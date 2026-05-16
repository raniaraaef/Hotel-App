import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Booking } from '../models/booking.model';
import { NotificationService } from './notification.service';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly api = `${environment.apiUrl}/bookings`;

  constructor(private http: HttpClient, private notify: NotificationService) {}

  getAll(): Observable<Booking[]> {
    return this.http.get<Booking[]>(this.api);
  }

  search(term: string): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.api}?q=${encodeURIComponent(term)}`);
  }

  getById(id: number | string): Observable<Booking> {
    return this.http.get<Booking>(`${this.api}/${id}`);
  }

  addBooking(booking: Omit<Booking, 'id'>): Observable<Booking> {
    return this.http.post<Booking>(this.api, booking).pipe(
      tap(b => this.notify.add(`Booking created for ${b.guestName}`))
    );
  }

  update(id: number | string, booking: Partial<Booking>): Observable<Booking> {
    return this.http.put<Booking>(`${this.api}/${id}`, booking).pipe(
      tap(() => this.notify.add('Booking updated'))
    );
  }

  delete(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`).pipe(
      tap(() => this.notify.add('Booking deleted'))
    );
  }
}
