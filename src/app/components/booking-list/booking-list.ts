import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Booking } from '../../models/booking.model';
import { BookingCard } from '../booking-card/booking-card';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [CommonModule, FormsModule, BookingCard],
  templateUrl: './booking-list.html',
  styleUrl: './booking-list.css',
})
export class BookingList implements OnInit, OnDestroy {
  title = 'Room Bookings';
  today = new Date('2026-03-17');

  bookings: Booking[] = [];
  loading = false;
  error   = '';

  searchTerm = '';

  constructor(private router: Router, private bookingService: BookingService) {}

  ngOnInit(): void {
    this.loadAll();
  }

  ngOnDestroy(): void {}

  onSearch(term: string): void {
    this.searchTerm = term;
  }

  private loadAll(): void {
    this.loading = true;
    this.bookingService.getAll().subscribe({
      next: (data) => { this.bookings = data; this.loading = false; },
      error: (err)  => { this.error = err.message; this.loading = false; },
    });
  }

  get activeCount(): number {
    return this.bookings.filter(b => b.status !== 'checked-out').length;
  }

  get filteredBookings(): Booking[] {
    const term = this.searchTerm.trim().toLowerCase();
    return this.bookings.filter(b => {
      const notCheckedOut = b.status !== 'checked-out';
      if (!term) return notCheckedOut;
      const matches =
        b.guestName.toLowerCase().includes(term) ||
        b.roomType.toLowerCase().includes(term) ||
        String(b.roomNumber).includes(term) ||
        b.status.toLowerCase().includes(term);
      return notCheckedOut && matches;
    });
  }

  checkIn(id: number): void {
    const booking = this.bookings.find(b => b.id === id);
    if (!booking || booking.status !== 'confirmed') return;
    this.bookingService.update(id, { status: 'checked-in' }).subscribe({
      next: (updated) => {
        this.bookings = this.bookings.map(b => b.id === id ? updated : b);
      },
    });
  }

  cancelBooking(id: number): void {
    this.bookingService.update(id, { status: 'checked-out' }).subscribe({
      next: (updated) => {
        this.bookings = this.bookings.map(b => b.id === id ? updated : b);
      },
    });
  }

  viewBooking(id: number): void {
    this.router.navigate(['/bookings', id]);
  }
}
