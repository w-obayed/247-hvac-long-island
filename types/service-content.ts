export interface ServiceProblemItem {
  title: string;
  description: string;
}

export interface ServiceSolutionItem {
  title: string;
  description: string;
  category: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceEquipmentItem {
  name: string;
  description: string;
}

export interface ServiceWhyChooseItem {
  title: string;
  description: string;
}

export interface ServiceFAQItem {
  question: string;
  answer: string;
}

export interface ServiceContentRecord {
  serviceId: string;
  bannerImage: string;
  bannerImageAlt: string;
  heroIntro: string;
  introHeading: string;
  introParagraphs: string[];
  introHighlights: string[];
  solutionsHeading: string;
  solutionsIntro: string;
  solutions: ServiceSolutionItem[];
  problemsHeading: string;
  problemsIntro: string;
  problems: ServiceProblemItem[];
  processHeading: string;
  processSteps: ServiceProcessStep[];
  equipmentHeading: string;
  equipmentItems: ServiceEquipmentItem[];
  whyChoosePoints: ServiceWhyChooseItem[];
  faqs: ServiceFAQItem[];
  finalCtaHeading: string;
  finalCtaDescription: string;
}
