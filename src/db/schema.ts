import type { Document } from "mongodb";

/** MongoDB document shapes used by the public form API. */
export interface EligibilityRequest extends Document {
  reference: string;
  name: string;
  village: string;
  ward: string | null;
  ageGroup: string;
  gender: string | null;
  occupation: string;
  incomeBand: string;
  householdSize: number | null;
  disability: string;
  documents: string[];
  interests: string[];
  matches: string[];
  phone: string | null;
  preferredLanguage: string;
  consent: true;
  status: string;
  createdAt: Date;
}

export interface AssistanceRequest extends Document {
  reference: string;
  schemeSlug: string;
  applicantType: string;
  name: string;
  village: string;
  phone: string | null;
  documentsReady: string;
  notes: string | null;
  consent: true;
  status: string;
  createdAt: Date;
}

export interface SaathiApplication extends Document {
  reference: string;
  name: string;
  age: number;
  gender: string;
  village: string;
  ward: string | null;
  phone: string;
  education: string;
  reading: string;
  hasSmartphone: boolean;
  hasBankAadhaar: boolean;
  priorWork: string | null;
  experience: string | null;
  hoursPerDay: string;
  availableFrom: string | null;
  consent: true;
  status: string;
  createdAt: Date;
}

export interface ContactMessage extends Document {
  reference: string;
  category: string;
  name: string;
  organisation: string | null;
  email: string | null;
  phone: string | null;
  subject: string | null;
  message: string;
  consent: true;
  status: string;
  createdAt: Date;
}

export interface SchemeView extends Document {
  schemeSlug: string;
  language: string;
  createdAt: Date;
}
