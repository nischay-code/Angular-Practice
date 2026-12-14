export interface Flight {
  id: number;
  airline: string;
  flightNo: string;
  origin: string;
  destination: string;
  departure: string; // ISO string
  durationMins: number;
  price: number;
  seatsLeft: number;
}
