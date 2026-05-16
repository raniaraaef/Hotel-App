import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'roomTypePrice',
  standalone: true,
})
export class RoomTypePricePipe implements PipeTransform {
  transform(roomType: string): string {
    switch (roomType) {
      case 'Standard': return '$100/night';
      case 'Deluxe':   return '$200/night';
      case 'Suite':    return '$400/night';
      default:         return 'Price on request';
    }
  }
}
