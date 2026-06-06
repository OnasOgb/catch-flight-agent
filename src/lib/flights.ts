export type Flight = {
  id: number;
  airline: string;
  flight: string;
  from: string;
  to: string;
  price: number;
  departure: string;
  arrival: string;
  duration: string;
  onTime: number;
  badge: string;
};

export const generateFlights = (details: Record<string, string>): Flight[] => {
  const from = (details.origin || "JFK").toUpperCase();
  const to = (details.destination || "LHR").toUpperCase();
  return [
    { id: 1, airline: "Delta", flight: "DL 402", from, to, price: 489, departure: "08:30", arrival: "20:15", duration: "7h 45m", onTime: 94, badge: "Best Value" },
    { id: 2, airline: "British Airways", flight: "BA 178", from, to, price: 542, departure: "21:00", arrival: "09:05+1", duration: "8h 05m", onTime: 88, badge: "Red-Eye" },
    { id: 3, airline: "Norse Atlantic", flight: "N0 102", from, to, price: 299, departure: "17:30", arrival: "05:45+1", duration: "8h 15m", onTime: 79, badge: "Budget" },
  ];
};
