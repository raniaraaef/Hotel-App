import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { BookingService } from '../../services/booking.service';
import { Booking, RoomType } from '../../models/booking.model';
import { HasUnsavedChanges } from '../../guards/unsaved-changes.guard';

@Component({
  selector: 'app-booking-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ReactiveFormsModule],
  templateUrl: './booking-detail.html',
  styleUrl: './booking-detail.css',
})
export class BookingDetail implements OnInit, HasUnsavedChanges {
  booking: Booking | undefined;
  loading = false;
  error   = '';

  // notes — guarded by canDeactivate
  notes      = '';
  savedNotes = '';

  // edit mode
  editMode  = false;
  roomTypes = Object.values(RoomType);

  editForm!: ReturnType<typeof this.fb.group>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookingService: BookingService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.editForm = this.fb.group({
      guestName:  ['', Validators.required],
      roomNumber: [0,  Validators.required],
      roomType:   ['', Validators.required],
      checkIn:    ['', Validators.required],
      nights:     [1,  [Validators.required, Validators.min(1)]],
    });

    const id = this.route.snapshot.paramMap.get('id')!;
    this.loading = true;
    this.bookingService.getById(id).subscribe({
      next: (b) => {
        this.booking    = b;
        this.notes      = b.notes ?? '';
        this.savedNotes = b.notes ?? '';
        this.loading    = false;
      },
      error: (err) => { this.error = err.message; this.loading = false; },
    });
  }

  get totalCost(): number {
    if (!this.booking) return 0;
    return Number(this.booking.price) * Number(this.booking.nights);
  }

  hasUnsavedChanges(): boolean {
    return this.notes !== this.savedNotes;
  }

  saveNotes(): void {
    if (!this.booking) return;
    this.bookingService.update(this.booking.id, { ...this.booking, notes: this.notes }).subscribe({
      next: (saved) => {
        this.booking    = saved;
        this.savedNotes = this.notes;
      },
      error: (err) => { this.error = err.message; },
    });
  }

  goBack(): void { this.router.navigate(['/bookings']); }

  // ── Edit ──────────────────────────────────────────────────────────────────
  startEdit(): void {
    if (!this.booking) return;
    this.editForm.patchValue({
      guestName:  this.booking.guestName,
      roomNumber: this.booking.roomNumber,
      roomType:   this.booking.roomType,
      checkIn:    this.booking.checkIn,
      nights:     this.booking.nights,
    });
    this.editMode = true;
  }

  saveEdit(): void {
    if (this.editForm.invalid || !this.booking) return;
    // merge form values with existing booking to preserve price, status, id
    const updated: Booking = {
      ...this.booking,
      ...this.editForm.value,
      roomNumber: Number(this.editForm.value.roomNumber),
      nights:     Number(this.editForm.value.nights),
    };
    this.bookingService.update(this.booking.id, updated).subscribe({
      next: (saved) => { this.booking = saved; this.editMode = false; },
      error: (err)  => { this.error = err.message; },
    });
  }

  cancelEdit(): void { this.editMode = false; }

  // ── Delete ────────────────────────────────────────────────────────────────
  deleteBooking(): void {
    if (!this.booking) return;
    if (!confirm(`Delete booking for ${this.booking.guestName}?`)) return;
    this.bookingService.delete(this.booking.id).subscribe({
      next: () => this.router.navigate(['/bookings']),
      error: (err) => { this.error = err.message; },
    });
  }
}
