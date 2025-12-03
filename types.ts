export interface WikiProfileData {
  title: string;
  infobox: {
    label: string;
    value: string;
  }[];
  biography: string; // HTML or Markdown formatted string
  imageFilename?: string;
}

export interface InfoboxProps {
  data: WikiProfileData['infobox'];
  title: string;
  imageFilename?: string;
  caption?: string;
}

export interface WikiLayoutProps {
  data: WikiProfileData | null;
  loading: boolean;
}