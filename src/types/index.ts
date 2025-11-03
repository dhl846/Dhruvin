export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  responsibilities: string[];
}

export interface Education {
  institution: string;
  degree: string;
  location: string;
  period: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
}

export interface Skill {
  category: string;
  items: string[];
}
