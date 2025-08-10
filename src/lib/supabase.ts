
import { createClient } from '@supabase/supabase-js'

// Replace with your actual Supabase URL and anon key
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'your-supabase-url'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-supabase-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for your database schema
export interface User {
  id: string
  email: string
  role: 'user' | 'admin'
  subscription_status: 'free' | 'premium' | 'enterprise'
  created_at: string
}

export interface Article {
  id: string
  title: string
  content: string
  author_id: string
  created_at: string
  updated_at: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  stock: number
  created_at: string
}

export interface Payment {
  id: string
  user_id: string
  amount: number
  status: 'pending' | 'completed' | 'failed'
  created_at: string
}
