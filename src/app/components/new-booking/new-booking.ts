import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BookingService } from '../../services/booking.service';
import { RoomType } from '../../models/room-type.enum';

@Component({
  selector: 'app-new-booking',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './new-booking.html',
  styleUrl: './new-booking.css',
})
export class NewBooking {
  roomTypes = Object.values(RoomType);

  // form model
  guestName   = '';
  email       = '';
  phone       = '';
  roomNumber  = 101;
  roomType    = RoomType.Standard;
  checkIn     = '';
  nights      = 1;

  constructor(private bookingService: BookingService, private router: Router) {}

  onSubmit(form: NgForm): void {
    if (form.invalid) return;

    const priceMap: Record<string, number> = {
      Standard: 100, Deluxe: 200, Suite: 400, Double: 150,
    };

    this.bookingService.addBooking({
      guestName:  this.guestName,
      roomNumber: this.roomNumber,
      roomType:   this.roomType,
      price:      priceMap[this.roomType] ?? 100,
      checkIn:    this.checkIn,
      nights:     this.nights,
      status:     'confirmed',
    }).subscribe({
      next: () => this.router.navigate(['/bookings']),
      error: (err) => console.error(err.message),
    });
  }

  onReset(form: NgForm): void {
    form.resetForm();
  }
}
