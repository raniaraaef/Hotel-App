import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private counter = new BehaviorSubject<number>(0);
  readonly loading$ = this.counter.pipe(map(n => n > 0));

  increment(): void { this.counter.next(this.counter.getValue() + 1); }
  decrement(): void { this.counter.next(Math.max(0, this.counter.getValue() - 1)); }
}
