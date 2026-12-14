import { Component } from '@angular/core';
import { FlightCard } from './flight-card/flight-card';
import { Flight } from './flight.model';

@Component({
  selector: 'app-root',
  imports: [FlightCard],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'Flight Dashboard';
  selectedFlight?: Flight;

  flights: Flight[] = [
    {
      id: 1, airline: 'Air India', flightNo: 'AI 101', origin: 'DEL', destination: 'BOM',
      departure: '2026-12-20T08:30:00', durationMins: 130, price: 120, seatsLeft: 12
    },
    {
      id: 2, airline: 'IndiGo', flightNo: '6E 204', origin: 'DEL', destination: 'BLR',
      departure: '2026-12-20T10:15:00', durationMins: 170, price: 95, seatsLeft: 3
    },
    {
      id: 3, airline: 'Air Canada', flightNo: 'AC 043', origin: 'YYZ', destination: 'DEL',
      departure: '2026-12-21T22:00:00', durationMins: 800, price: 780, seatsLeft: 20
    },
  ];

  onFlightSelected(flight: Flight) {
    this.selectedFlight = flight;
  }
}
