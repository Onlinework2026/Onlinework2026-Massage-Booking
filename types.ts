
export enum BookingStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED'
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // minutes
  price: number;
}

export interface Therapist {
  id: string;
  name: string;
  specialties: string[];
  avatar?: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface Booking {
  id: string;
  clientId: string;
  serviceId: string;
  therapistId?: string;
  date: string; // ISO string
  time: string; // "HH:mm"
  status: BookingStatus;
  createdAt: string;
}

export interface AppData {
  bookings: Booking[];
  clients: Client[];
  services: Service[];
  therapists: Therapist[];
}
