import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Client = {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
};

export type Template = {
  id: string;
  name: string;
  description: string;
  created_at: string;
};

export type Session = {
  id: string;
  client_id: string | null;
  template_id: string | null;
  session_date: string;
  notes: string;
  created_at: string;
  updated_at: string;
  client?: Client;
  template?: Template;
};
