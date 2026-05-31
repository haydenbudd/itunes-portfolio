export interface ProfileStat {
  value: string;
  label: string;
}

export interface ProfileRole {
  title: string;
  org: string;
  span: string;
  blurb: string;
  current?: boolean;
}

export interface ProfileEducation {
  title: string;
  detail: string;
}

export interface ProfileContact {
  email: string;
  phone: string;
  website: string;
  linkedin: string;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  tagline: string;
  summary: string;
  stats: ProfileStat[];
  experience: ProfileRole[];
  skills: string[];
  education: ProfileEducation[];
  contact: ProfileContact;
}
