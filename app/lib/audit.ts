import { promises as dns } from "node:dns";
import net from "node:net";

export type AuditStatus = "pass" | "warn" | "fail";

export type AuditCategory =
    | "Performance"
    | "Mobile"
    | "SEO"
    | "Conversion"
    | "Trust";

export type AuditFinding = {
    id: string;
    category: AuditCategory;
    label: string;
    status: AuditStatus;
    detail: string;
};

export type AuditResult = {
    url: string;
    finalUrl: string;
    score: number;
    grade: string;
    summary: string;
    scannedAt: string;
    categories: { name: AuditCategory; score: number }[];
    findings: AuditFinding[];
};

type RawFinding = AuditFinding & { weight: number };

const MAX_BYTES = 600_000;
const TIMEOUT_MS = 9000;
const MAX_REDIRECTS = 3;
const USER_AGENT =
    "Mozilla/5.0 (compatible; FindmakAudit/1.0; +https://findmak.com)";

export class AuditError extends Error {}

function isPrivateAddress(address: string): boolean {
    if (net.isIPv4(address)) {
        const [a, b] = address.split(".").map(Number);
        if (a === 0 || a === 10 || a === 127) return true;
        if (a === 169 && b === 254) return true;
        if (a === 172 && b >= 16 && b <= 31) return true;
        if (a === 192 && b === 168) return true;
        if (a === 100 && b >= 64 && b <= 127) return true;
        if (a >= 224) return true;
        return false;
    }

    if (net.isIPv6(address)) {
        const lower = address.toLowerCase();
        if (lower === "::1" || lower === "::") return true;
        if (lower.startsWith("fc") || lower.startsWith("fd")) return true;
        if (lower.startsWith("fe80")) return true;
        if (lower.startsWith("::ffff:")) return isPrivateAddress(lower.slice(7));
        return false;
    }

    // Anything we cannot classify is blocked rather than allowed.
    return true;
}

async function assertPublicHost(hostname: string): Promise<void> {
    const host = hostname.replace(/^\[|\]$/g, "").toLowerCase();

    if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".internal")) {
        throw new AuditError("That address is not a public website.");
    }

    if (net.isIP(host)) {
        if (isPrivateAddress(host)) {
            throw new AuditError("That address is not a public website.");
        }
        return;
    }

    let records: { address: string }[];
    try {
        records = await dns.lookup(host, { all: true });
    } catch {
        throw new AuditError("I could not find that domain. Check the spelling and try again.");
    }

    if (records.length === 0) {
        throw new AuditError("I could not find that domain. Check the spelling and try again.");
    }

    if (records.some((record) => isPrivateAddress(record.address))) {
        throw new AuditError("That address is not a public website.");
    }
}

export function normalizeUrl(input: string): URL {
    const trimmed = input.trim();
    if (!trimmed) {
        throw new AuditError("Enter a website address to audit.");
    }

    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

    let url: URL;
    try {
        url = new URL(withProtocol);
    } catch {
        throw new AuditError("That does not look like a valid website address.");
    }

    if (url.protocol !== "http:" && url.protocol !== "https:") {
        throw new AuditError("Only http and https websites can be audited.");
    }

    if (url.port && url.port !== "80" && url.port !== "443") {
        throw new AuditError("Only standard web ports can be audited.");
    }

    if (!url.hostname || (!url.hostname.includes(".") && !net.isIP(url.hostname))) {
        throw new AuditError("Enter a full domain, like example.com.");
    }

    url.hash = "";
    return url;
}

async function fetchPage(startUrl: URL): Promise<{
    html: string;
    finalUrl: string;
    ttfbMs: number;
    bytes: number;
    encoding: string | null;
    status: number;
}> {
    let current = startUrl;

    for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
        await assertPublicHost(current.hostname);

        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
        const startedAt = Date.now();

        let response: Response;
        try {
            response = await fetch(current.toString(), {
                redirect: "manual",
                signal: controller.signal,
                headers: {
                    "user-agent": USER_AGENT,
                    accept: "text/html,application/xhtml+xml",
                    "accept-language": "en-US,en;q=0.9",
                },
            });
        } catch (error) {
            clearTimeout(timer);
            if (error instanceof Error && error.name === "AbortError") {
                throw new AuditError(
                    "Your site took too long to respond. It may be down or very slow right now."
                );
            }
            throw new AuditError(
                "I could not load that site. Check the address, or it may be blocking automated visits."
            );
        }

        const ttfbMs = Date.now() - startedAt;

        if ([301, 302, 303, 307, 308].includes(response.status)) {
            const location = response.headers.get("location");
            clearTimeout(timer);
            if (!location) {
                throw new AuditError("That site redirected in a way I could not follow.");
            }
            try {
                current = new URL(location, current);
            } catch {
                throw new AuditError("That site redirected in a way I could not follow.");
            }
            if (current.protocol !== "http:" && current.protocol !== "https:") {
                throw new AuditError("That site redirected somewhere I cannot audit.");
            }
            continue;
        }

        const contentType = response.headers.get("content-type") ?? "";
        if (!contentType.includes("text/html") && !contentType.includes("application/xhtml")) {
            clearTimeout(timer);
            throw new AuditError(
                "That address did not return a web page, so there is nothing for me to audit."
            );
        }

        let html = "";
        let bytes = 0;
        if (response.body) {
            const reader = response.body.getReader();
            const decoder = new TextDecoder("utf-8", { fatal: false });
            try {
                for (;;) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    if (!value) continue;
                    bytes += value.byteLength;
                    html += decoder.decode(value, { stream: true });
                    if (bytes >= MAX_BYTES) {
                        await reader.cancel();
                        break;
                    }
                }
                html += decoder.decode();
            } catch {
                // Partial markup still gives us useful signals.
            }
        }
        clearTimeout(timer);

        return {
            html,
            finalUrl: current.toString(),
            ttfbMs,
            bytes,
            encoding: response.headers.get("content-encoding"),
            status: response.status,
        };
    }

    throw new AuditError("That site redirected too many times.");
}

function textOf(html: string): string {
    return html
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/&nbsp;/gi, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function metaContent(html: string, name: string): string | null {
    const patterns = [
        new RegExp(`<meta[^>]+name=["']${name}["'][^>]*content=["']([^"']*)["']`, "i"),
        new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*name=["']${name}["']`, "i"),
        new RegExp(`<meta[^>]+property=["']${name}["'][^>]*content=["']([^"']*)["']`, "i"),
        new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*property=["']${name}["']`, "i"),
    ];
    for (const pattern of patterns) {
        const match = html.match(pattern);
        if (match) return match[1].trim();
    }
    return null;
}

function scoreFindings(findings: RawFinding[]): number {
    const totalWeight = findings.reduce((sum, finding) => sum + finding.weight, 0);
    if (totalWeight === 0) return 0;
    const earned = findings.reduce((sum, finding) => {
        if (finding.status === "pass") return sum + finding.weight;
        if (finding.status === "warn") return sum + finding.weight * 0.5;
        return sum;
    }, 0);
    return Math.round((earned / totalWeight) * 100);
}

function gradeFor(score: number): string {
    if (score >= 85) return "Strong";
    if (score >= 70) return "Solid, with gaps";
    if (score >= 50) return "Needs work";
    return "Costing you customers";
}

export async function runAudit(rawUrl: string): Promise<AuditResult> {
    const target = normalizeUrl(rawUrl);
    const page = await fetchPage(target);
    const html = page.html;
    const plainText = textOf(html);
    const words = plainText ? plainText.split(" ").filter(Boolean).length : 0;

    const findings: RawFinding[] = [];

    // Trust
    findings.push({
        id: "https",
        category: "Trust",
        label: "Secure connection (HTTPS)",
        weight: 10,
        status: page.finalUrl.startsWith("https://") ? "pass" : "fail",
        detail: page.finalUrl.startsWith("https://")
            ? "Your site loads over a secure connection."
            : "Your site loads over plain HTTP. Browsers flag this as not secure, and visitors leave.",
    });

    const hasFavicon = /<link[^>]+rel=["'][^"']*icon/i.test(html);
    findings.push({
        id: "favicon",
        category: "Trust",
        label: "Browser icon",
        weight: 3,
        status: hasFavicon ? "pass" : "warn",
        detail: hasFavicon
            ? "Your site has a favicon, which makes it look finished in browser tabs."
            : "No favicon found. It is a small detail that makes a site feel unfinished.",
    });

    // Performance
    const speedStatus: AuditStatus =
        page.ttfbMs <= 700 ? "pass" : page.ttfbMs <= 1800 ? "warn" : "fail";
    findings.push({
        id: "speed",
        category: "Performance",
        label: "Server response time",
        weight: 12,
        status: speedStatus,
        detail: `Your homepage started responding in about ${formatMs(page.ttfbMs)}. ${
            speedStatus === "pass"
                ? "That is fast."
                : speedStatus === "warn"
                  ? "Under two seconds is workable, but there is room to improve."
                  : "Anything over two seconds loses a meaningful share of visitors."
        }`,
    });

    const compressed = /gzip|br|deflate/i.test(page.encoding ?? "");
    findings.push({
        id: "compression",
        category: "Performance",
        label: "Compressed delivery",
        weight: 5,
        status: compressed ? "pass" : "warn",
        detail: compressed
            ? "Your server compresses the page before sending it."
            : "No compression detected on the HTML. Enabling it is usually a five-minute fix.",
    });

    const weightStatus: AuditStatus =
        page.bytes <= 160_000 ? "pass" : page.bytes <= 450_000 ? "warn" : "fail";
    findings.push({
        id: "page-weight",
        category: "Performance",
        label: "Page size",
        weight: 8,
        status: weightStatus,
        detail: `The HTML alone is about ${formatKb(page.bytes)}. ${
            weightStatus === "pass"
                ? "That is lean."
                : "Large pages are slower on phones and on weak connections."
        }`,
    });

    // Mobile
    const viewport = metaContent(html, "viewport");
    const hasResponsiveViewport = Boolean(viewport && /width\s*=\s*device-width/i.test(viewport));
    findings.push({
        id: "viewport",
        category: "Mobile",
        label: "Mobile viewport",
        weight: 12,
        status: hasResponsiveViewport ? "pass" : "fail",
        detail: hasResponsiveViewport
            ? "Your site tells phones to scale to the screen properly."
            : "No responsive viewport tag found. On a phone, your site probably renders as a shrunken desktop page.",
    });

    // SEO
    const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? "";
    const titleStatus: AuditStatus = !title
        ? "fail"
        : title.length < 15 || title.length > 70
          ? "warn"
          : "pass";
    findings.push({
        id: "title",
        category: "SEO",
        label: "Page title",
        weight: 10,
        status: titleStatus,
        detail: title
            ? `Your title is "${title}" (${title.length} characters). ${
                  titleStatus === "pass"
                      ? "Good length for search results."
                      : "Aim for roughly 15 to 70 characters so it is not truncated."
              }`
            : "No page title found. That is the first thing search engines show.",
    });

    const description = metaContent(html, "description") ?? "";
    const descriptionStatus: AuditStatus = !description
        ? "fail"
        : description.length < 50 || description.length > 170
          ? "warn"
          : "pass";
    findings.push({
        id: "description",
        category: "SEO",
        label: "Meta description",
        weight: 8,
        status: descriptionStatus,
        detail: description
            ? `Your description is ${description.length} characters. ${
                  descriptionStatus === "pass"
                      ? "Well sized for search snippets."
                      : "Aim for 50 to 170 characters."
              }`
            : "No meta description. Search engines will invent one for you, usually badly.",
    });

    const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
    const h1Status: AuditStatus = h1Count === 1 ? "pass" : h1Count === 0 ? "fail" : "warn";
    findings.push({
        id: "headings",
        category: "SEO",
        label: "Main heading",
        weight: 8,
        status: h1Status,
        detail:
            h1Count === 1
                ? "You have exactly one H1, which tells search engines what the page is about."
                : h1Count === 0
                  ? "No H1 heading found on the page."
                  : `You have ${h1Count} H1 headings. One clear H1 per page is the standard.`,
    });

    const ldJsonBlocks = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)]
        .map((match) => match[1])
        .join(" ");
    const hasLocalBusiness = /localbusiness|professionalservice|store|restaurant|dentist|autorepair/i.test(
        ldJsonBlocks
    );
    const hasAnySchema = ldJsonBlocks.trim().length > 0;
    findings.push({
        id: "structured-data",
        category: "SEO",
        label: "Local business structured data",
        weight: 8,
        status: hasLocalBusiness ? "pass" : hasAnySchema ? "warn" : "fail",
        detail: hasLocalBusiness
            ? "You have local business schema, which helps you show up in local results."
            : hasAnySchema
              ? "Some structured data is present, but nothing that identifies your business locally."
              : "No structured data found. Local business schema is how search engines confirm your hours, location, and services.",
    });

    const noindex = /<meta[^>]+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html);
    findings.push({
        id: "indexing",
        category: "SEO",
        label: "Search engine indexing",
        weight: 10,
        status: noindex ? "fail" : "pass",
        detail: noindex
            ? "Your page tells search engines not to index it. Nothing else on this list matters until that is removed."
            : "Nothing is blocking search engines from indexing the page.",
    });

    const images = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
    const imagesWithAlt = images.filter((tag) =>
        /alt=["'][^"']+["']/i.test(tag)
    ).length;
    const altCoverage = images.length ? imagesWithAlt / images.length : 0;
    const altStatus: AuditStatus =
        images.length === 0
            ? "warn"
            : altCoverage >= 0.8
              ? "pass"
              : altCoverage >= 0.4
                ? "warn"
                : "fail";
    findings.push({
        id: "image-alt",
        category: "SEO",
        label: "Image alt text",
        weight: 6,
        status: altStatus,
        detail:
            images.length === 0
                ? "No images found on the page. Visual proof of your work is one of the strongest trust signals you have."
                : `${imagesWithAlt} of ${images.length} images ${imagesWithAlt === 1 ? "has" : "have"} alt text. ${
                      altStatus === "pass"
                          ? "That is solid for both accessibility and image search."
                          : "Missing alt text hurts accessibility and image search."
                  }`,
    });

    const contentStatus: AuditStatus =
        words >= 300 ? "pass" : words >= 120 ? "warn" : "fail";
    findings.push({
        id: "content",
        category: "SEO",
        label: "Content depth",
        weight: 8,
        status: contentStatus,
        detail: `I counted roughly ${words} words of visible text. ${
            contentStatus === "pass"
                ? "Enough for search engines to understand what you do."
                : "Thin pages struggle to rank for anything beyond your business name."
        }`,
    });

    const hasOgTitle = Boolean(metaContent(html, "og:title"));
    const hasOgImage = Boolean(metaContent(html, "og:image"));
    const ogStatus: AuditStatus = hasOgTitle && hasOgImage ? "pass" : hasOgTitle || hasOgImage ? "warn" : "fail";
    findings.push({
        id: "social-preview",
        category: "SEO",
        label: "Link preview tags",
        weight: 5,
        status: ogStatus,
        detail:
            ogStatus === "pass"
                ? "Links to your site show a proper title and image when shared."
                : "Without Open Graph tags, your site shares as a bare link with no image on social and in messages.",
    });

    // Conversion
    const hasTel = /href=["']tel:/i.test(html);
    const hasMailto = /href=["']mailto:/i.test(html);
    const hasForm = /<form\b/i.test(html);
    const hasMap = /maps\.google|google\.com\/maps|maps\.apple/i.test(html);
    const conversionHits = [hasTel, hasMailto, hasForm].filter(Boolean).length;
    findings.push({
        id: "contact-paths",
        category: "Conversion",
        label: "Ways to contact you",
        weight: 12,
        status: conversionHits >= 2 ? "pass" : conversionHits === 1 ? "warn" : "fail",
        detail:
            conversionHits === 0
                ? "I found no clickable phone number, email link, or contact form. Visitors who are ready to buy have nowhere to go."
                : `Found ${[
                      hasTel ? "a clickable phone number" : null,
                      hasMailto ? "an email link" : null,
                      hasForm ? "a contact form" : null,
                  ]
                      .filter(Boolean)
                      .join(", ")}. ${
                      conversionHits >= 2
                          ? "Good spread of ways to reach you."
                          : "One path is better than none, but a phone number plus a form converts far better."
                  }`,
    });

    findings.push({
        id: "location",
        category: "Conversion",
        label: "Location and directions",
        weight: 5,
        status: hasMap ? "pass" : "warn",
        detail: hasMap
            ? "Your page includes a map or directions, which local customers look for."
            : "No map or directions found. For a local business, that is often the last thing a customer checks.",
    });

    const score = scoreFindings(findings);
    const categoryNames: AuditCategory[] = [
        "Performance",
        "Mobile",
        "SEO",
        "Conversion",
        "Trust",
    ];

    const categories = categoryNames.map((name) => ({
        name,
        score: scoreFindings(findings.filter((finding) => finding.category === name)),
    }));

    const failures = findings.filter((finding) => finding.status === "fail").length;

    return {
        url: target.toString(),
        finalUrl: page.finalUrl,
        score,
        grade: gradeFor(score),
        summary: `${findings.length} checks run. ${failures} ${
            failures === 1 ? "issue needs" : "issues need"
        } attention.`,
        scannedAt: new Date().toISOString(),
        categories,
        findings: findings
            .slice()
            .sort((a, b) => severityRank(a.status) - severityRank(b.status))
            .map(({ weight: _weight, ...finding }) => finding),
    };
}

function severityRank(status: AuditStatus): number {
    if (status === "fail") return 0;
    if (status === "warn") return 1;
    return 2;
}

function formatMs(ms: number): string {
    if (ms < 1000) return `${ms}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
}

function formatKb(bytes: number): string {
    return `${Math.round(bytes / 1024)}KB`;
}
