export interface PracticeSummary {
  id: string;
  name: string;
  city: string;
  country: string;
  newPatientsThisMonth: number;
  appointmentRequests: number;
  conversionRate: number; // e.g., 18.5
  marketingSpend: number; // Optional 4th metric
  monthlyTrend: number[]; // length 6, e.g., [10, 12, 8, 15, 18, 20]
  recommendations?: string[]; // Optional extra field for design
}
