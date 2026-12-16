import certificatesData from "@/data/certificates.json";
import experienceData from "@/data/experience.json";

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  image?: string;
  url: string;
};

export type Experience = {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
};

export const certificates = certificatesData as Certificate[];
export const experience = experienceData as Experience[];
