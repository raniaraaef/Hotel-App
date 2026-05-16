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

  @Output() view    = new EventEmitter<number>();
  @Output() cancel  = new EventEmitter<number>();
  @Output() checkIn = new EventEmitter<number>();

  @ViewChild('quickNoteInput') quickNoteInput!: ElementRef<HTMLInputElement>;

  seconds: number = 0;
  private timer: any;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['booking'] && !changes['booking'].firstChange) {
      const prev = changes['booking'].previousValue as Booking;
      const curr = changes['booking'].currentValue as Booking;
      console.log(`[BookingCard] booking changed — Room ${prev?.roomNumber} → Room ${curr?.roomNumber}`);
    }
  }

  ngOnInit(): void {
    this.timer = setInterval(() => { this.seconds++; }, 1000);
  }

  ngAfterViewInit(): void {
    if (this.quickNoteInput) {
      this.quickNoteInput.nativeElement.focus();
    }
  }

  ngOnDestroy(): void {
    clearInterval(this.timer);
  }

  onView(): void    { this.view.emit(this.booking.id); }
  onCancel(): void  { this.cancel.emit(this.booking.id); }
  onCheckIn(): void { this.checkIn.emit(this.booking.id); }
}
