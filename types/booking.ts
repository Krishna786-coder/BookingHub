export type ServiceType = "Cleaning" | "Plumbing" | "Electrical";

export interface Booking {
  id: string;
  name: string;
  date: string;
  service: ServiceType;
}
