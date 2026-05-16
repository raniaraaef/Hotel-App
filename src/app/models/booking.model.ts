import { RoomType } from './room-type.enum';

export interface Booking {
  id: number;
  guestName: string;
  roomNumber: number;
  roomType: RoomType;
  price: number;
  checkIn: string;
  nights: number;
  status: 'confirmed' | 'checked-in' | 'checked-out';
  notes?: string;
}

// keep backward compat — re-export RoomType from here
export { RoomType };
