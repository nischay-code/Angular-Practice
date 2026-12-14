import { Component, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Flight } from '../flight.model';

@Component({
  selector: 'app-flight-card',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './flight-card.html',
  styleUrl: './flight-card.css',
})
export class FlightCard {
  flight = input.required<Flight>();   // like a required prop
  selected = output<Flight>();         // like an onSelect callback prop

  onSelect() {
    this.selected.emit(this.flight());  // signal inputs are read by calling them
  }
}
