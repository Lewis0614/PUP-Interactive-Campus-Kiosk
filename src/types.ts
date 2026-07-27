export interface LocationItem {
  id: string;
  num: number;
  name: string;
  category: "Landmark" | "Historical" | "Academics" | "Sports" | "Services" | "Research" | "Recreational";
  description: string;
  image: string;
  x: number; // percentage X position on the vicinity map (0-100)
  y: number; // percentage Y position on the vicinity map (0-100)
  areaCoords: number[]; // absolute pixel coords on a 2200x1450 resolution map (X, Y, Radius)
}

export interface DirectoryEntry {
  id: string;
  name: string;
  building: string;
  office: string;
  locationNum: number; // matching vicinity map numbers if applicable
  phone: string;
  email: string;
  floor: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  date: string; // "July 12, 2026"
  time: string; // "9:00 AM - 12:00 PM"
  location: string;
  description: string;
  category: "Academic" | "Cultural" | "Sports" | "Student Life";
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
