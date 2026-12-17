// This month's shipments by status (colors match the status badges)
export const shipmentsByStatus = [
  { status: "delivered", count: 275, fill: "var(--chart-3)" },
  { status: "in_transit", count: 200, fill: "var(--chart-1)" },
  { status: "pending", count: 187, fill: "var(--chart-4)" },
  { status: "cancelled", count: 34, fill: "var(--chart-5)" },
];

export const shipmentsThisMonth = shipmentsByStatus.reduce((total, { count }) => total + count, 0);

// The last 12 months, ending with this month
export const monthlyShipments = [
  { name: "Jan", total: 412 },
  { name: "Feb", total: 455 },
  { name: "Mar", total: 438 },
  { name: "Apr", total: 497 },
  { name: "May", total: 521 },
  { name: "Jun", total: 560 },
  { name: "Jul", total: 538 },
  { name: "Aug", total: 590 },
  { name: "Sep", total: 612 },
  { name: "Oct", total: 604 },
  { name: "Nov", total: 655 },
  { name: "Dec", total: shipmentsThisMonth },
];
