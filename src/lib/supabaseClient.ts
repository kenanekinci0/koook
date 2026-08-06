import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  // Bu hata, .env.local (yerel) veya GitHub Actions secrets (deploy) eksikse görünür.
  console.error(
    'Supabase ortam değişkenleri eksik: VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY tanımlı olmalı.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
