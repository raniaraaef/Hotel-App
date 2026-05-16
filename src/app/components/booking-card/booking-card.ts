import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { Booking } from '../../models/booking.model';

@Component({
  selector: 'app-booking-card',
  standalone: true,
  imports: [],
  templateUrl: './booking-card.html',
  styleUrl: './booking-card.css',
})
export class BookingCard implements OnChanges, OnInit, AfterViewInit, OnDestroy {
  @Input() booking!: Booking;

  @Output() view = new EventEmitter<number>();
  @Output() cancel = new EventEmitter<number>();
  @Output() checkIn = new EventEmitter<number>();

  // @ViewChild — ref to the "Quick note" input, used in ngAfterViewInit
  @ViewChild('quickNoteInput') quickNoteInput!: ElementRef<HTMLInputElement>;

  // Live "Online for Xs" counter displayed in the card meta line
  seconds: number = 0;
  private timer: any;

  // ─── 1. ngOnChanges ───────────────────────────────────────────────────────
  // Fires whenever the parent changes the @Input booking value
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['booking'] && !changes['booking'].firstChange) {
      const prev = changes['booking'].previousValue as Booking;
      const curr = changes['booking'].currentValue as Booking;
      console.log(
        `[BookingCard] booking changed — old: Room ${prev?.roomNumber} (id:${prev?.id}) → new: Room ${curr?.roomNumber} (id:${curr?.id})`
      );
    }
  }

  // ─── 2. ngOnInit ──────────────────────────────────────────────────────────
  // Fires once after first ngOnChanges — start the per-second counter here
  ngOnInit(): void {
    this.timer = setInterval(() => {
      this.seconds++;
    }, 1000);
  }

  // ─── 3. ngAfterViewInit ───────────────────────────────────────────────────
  // Fires once after the template is rendered — @ViewChild refs are ready here
  ngAfterViewInit(): void {
    if (this.quickNoteInput) {
      this.quickNoteInput.nativeElement.focus();
    }
  }

  // ─── 4. ngOnDestroy ───────────────────────────────────────────────────────
  // Fires just before Angular removes the component from the DOM
  ngOnDestroy(): void {
    clearInterval(this.timer); // ← comment this out to demonstrate the memory leak
    console.log(`[BookingCard id:${this.booking.id}] destroyed — timer cleared`);
  }

  onView(): void {
    this.view.emit(this.booking.id);
  }

  onCancel(): void {
    this.cancel.emit(this.booking.id);
  }

  onCheckIn(): void {
    this.checkIn.emit(this.booking.id);
  }
}
