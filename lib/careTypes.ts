export type CareSite = {
  name: string;
  area: string;
  address: string;
  phone: string;
  phoneLabel: "Main" | "Emergency department" | "Clinic";
  url: string;
  kind: "hospital" | "urgent";
  audience: "Children" | "Adults" | "All ages" | "Check with provider";
  note?: string;
  aliases?: string[];
  sources?: string[];
};

export type CareArea = {
  id: string;
  name: string;
  centroid: { lat: number; lng: number };
};

export type CareResult = CareSite & {
  point?: [number, number];
  miles?: number;
};
