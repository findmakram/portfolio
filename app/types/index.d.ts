export type TCommonProps = {
  title?: string;
  name?: string;
  icon?: string;
};

export type TExperience = {
  companyName: string;
  iconBg: string;
  date: string;
  points: string[];
  icon?: string;
} & Required<Omit<TCommonProps, "name" | "icon">>;

export type TProject = {
  description: string;
  tags: {
    name: string;
    color: string;
  }[];
  image: string;
  sourceCodeLink: string;
  liveDemoLink: string;
} & Required<Pick<TCommonProps, "name">>;

export type TTechnology = Required<Omit<TCommonProps, "title">>;

export type TNavLink = {
  id: string;
} & Required<Pick<TCommonProps, "title">>;

export type TService = Required<Omit<TCommonProps, "name">>;

export type TMotion = {
  direction: "up" | "down" | "left" | "right";
  type: "tween" | "spring" | "inertia";
  delay: number;
  duration: number;
};

export type TCaseStudy = {
  name: string;
  category: string;
  service: string;
  summary: string;
  tags: string[];
};

export type TPricingTier = {
  name: string;
  price: string;
  pages: string;
  description: string;
  features: string[];
  featured: boolean;
};

export type TProcessStep = {
  step: string;
  title: string;
  description: string;
};
