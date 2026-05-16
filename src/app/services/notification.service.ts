import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  // private — components can't push directly
  private readonly _messages = new BehaviorSubject<string[]>([]);

  // read-only public streams
  readonly messages$ = this._messages.asObservable();
  readonly count$    = this._messages.pipe(map(m => m.length));

  add(message: string): void {
    this._messages.next([...this._messages.getValue(), message]);
  }

  clear(): void {
    this._messages.next([]);
  }
}
