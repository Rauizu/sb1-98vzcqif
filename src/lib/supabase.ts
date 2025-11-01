import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string;
  created_at: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  bio: string;
  image_url: string | null;
  created_at: string;
}

export interface Booking {
  id?: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  booking_date: string;
  start_time: string;
  duration_minutes: number;
  services: string[];
  notes: string;
  status?: string;
  created_at?: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  image_url: string;
  category: string;
  created_at: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  order_index: number;
  created_at: string;
}
