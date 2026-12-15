export interface Metric { id: string; label: string; value: number; unit: string; }

// mock for now. The idea is to swap the source without touching the components
export const mockMetrics: Metric[] = [
  { id: "orders", label: "Orders today", value: 128, unit: "orders" },
  { id: "tickets", label: "Open tickets", value: 14, unit: "tickets" },
  { id: "uptime", label: "Uptime (mock)", value: 99, unit: "%" },
];

export function getMetrics(): Metric[] { return mockMetrics; }
