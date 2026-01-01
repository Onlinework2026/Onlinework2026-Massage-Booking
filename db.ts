
import { AppData, Booking, Client, Service, Therapist } from './types';
import { INITIAL_SERVICES, INITIAL_THERAPISTS } from './constants';

const DB_KEY = 'zenflow_db_v1';

// Simple obfuscation for demo-level "encryption"
const obfuscate = (str: string) => btoa(str);
const deobfuscate = (str: string) => atob(str);

export const saveDB = (data: AppData) => {
  const serialized = JSON.stringify(data);
  localStorage.setItem(DB_KEY, obfuscate(serialized));
};

export const loadDB = (): AppData => {
  const raw = localStorage.getItem(DB_KEY);
  if (!raw) {
    const defaultData: AppData = {
      bookings: [],
      clients: [],
      services: INITIAL_SERVICES,
      therapists: INITIAL_THERAPISTS
    };
    saveDB(defaultData);
    return defaultData;
  }
  try {
    return JSON.parse(deobfuscate(raw));
  } catch (e) {
    console.error("Failed to load DB", e);
    return { bookings: [], clients: [], services: [], therapists: [] };
  }
};

export const addBooking = (booking: Booking, client: Client) => {
  const db = loadDB();
  
  // Update or add client
  const existingClientIndex = db.clients.findIndex(c => c.email === client.email);
  if (existingClientIndex > -1) {
    db.clients[existingClientIndex] = client;
  } else {
    db.clients.push(client);
  }

  db.bookings.push(booking);
  saveDB(db);
};

export const updateBookingStatus = (id: string, status: any) => {
  const db = loadDB();
  const index = db.bookings.findIndex(b => b.id === id);
  if (index > -1) {
    db.bookings[index].status = status;
    saveDB(db);
  }
};
