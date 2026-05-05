export type PlotStatus = "Private" | "For Sale";

export type GeoPoint = [number, number];

export interface PriceHistoryEntry {
  year: string;
  value: number;
}

export interface AmenityInfo {
  nearestHospitalKm: number;
  mainRoadAccess: boolean;
  nearestSchoolKm: number;
}

export interface LandPlot {
  id: string;
  thramNo: string;
  plotId: string;
  ownerName: string;
  location: string;
  area: string;
  status: PlotStatus;
  token: string | null;
  coordinates: GeoPoint[];
  seededToken?: boolean;
  priceHistory: PriceHistoryEntry[];
  amenities: AmenityInfo;
}

export interface DemoUser {
  email: string;
  role: "owner";
}
