
import { supabase } from './supabase'

export interface Article {
  id?: string
  title: string
  content: string
  author_id: string
  published: boolean
  featured_image?: string
  tags?: string[]
  view_count?: number
  created_at?: string
  updated_at?: string
}

export interface Product {
  id?: string
  name: string
  description: string
  price: number
  image_url?: string
  stock?: number
  author_id: string
  category?: string
  active?: boolean
  created_at?: string
  updated_at?: string
}

export interface User {
  id: string
  email: string
  full_name?: string
  role: 'user' | 'admin'
  subscription_status: 'free' | 'premium' | 'enterprise'
  avatar_url?: string
  created_at: string
}

export interface Payment {
  id?: string
  user_id: string
  amount: number
  currency?: string
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  stripe_payment_intent_id?: string
  product_id?: string
  subscription_type?: string
  created_at?: string
}

export interface AnalyticsEvent {
  id?: string
  user_id?: string
  event_type: string
  event_data?: any
  created_at?: string
}

// User operations
export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single()

  if (error) throw error
  return data
}

export const updateUserRole = async (userId: string, role: 'user' | 'admin') => {
  const { data, error } = await supabase
    .from('users')
    .update({ role })
    .eq('id', userId)
    .select()

  if (error) throw error
  return data[0]
}

export const getAllUsers = async () => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

// Article operations
export const createArticle = async (article: Omit<Article, 'id' | 'created_at' | 'updated_at'>) => {
  const { data, error } = await supabase
    .from('articles')
    .insert([article])
    .select()
  
  if (error) throw error
  return data[0]
}

export const getArticles = async (userId?: string, publishedOnly = false) => {
  let query = supabase.from('articles').select(`
    *,
    users!articles_author_id_fkey(full_name, email)
  `)
  
  if (userId) {
    query = query.eq('author_id', userId)
  }
  
  if (publishedOnly) {
    query = query.eq('published', true)
  }
  
  const { data, error } = await query.order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export const updateArticle = async (id: string, updates: Partial<Article>) => {
  const { data, error } = await supabase
    .from('articles')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
  
  if (error) throw error
  return data[0]
}

export const deleteArticle = async (id: string) => {
  const { error } = await supabase
    .from('articles')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

export const incrementArticleViews = async (articleId: string) => {
  const { error } = await supabase.rpc('increment_article_views', {
    article_id: articleId
  })
  
  if (error) console.error('Error incrementing views:', error)
}

// Product operations
export const createProduct = async (product: Omit<Product, 'id' | 'created_at' | 'updated_at'>) => {
  const { data, error } = await supabase
    .from('products')
    .insert([product])
    .select()
  
  if (error) throw error
  return data[0]
}

export const getProducts = async (userId?: string, activeOnly = false) => {
  let query = supabase.from('products').select(`
    *,
    users!products_author_id_fkey(full_name, email)
  `)
  
  if (userId) {
    query = query.eq('author_id', userId)
  }
  
  if (activeOnly) {
    query = query.eq('active', true)
  }
  
  const { data, error } = await query.order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export const updateProduct = async (id: string, updates: Partial<Product>) => {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)
    .select()
  
  if (error) throw error
  return data[0]
}

export const deleteProduct = async (id: string) => {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

// Payment operations
export const createPayment = async (payment: Omit<Payment, 'id' | 'created_at'>) => {
  const { data, error } = await supabase
    .from('payments')
    .insert([payment])
    .select()
  
  if (error) throw error
  return data[0]
}

export const getPayments = async (userId?: string) => {
  let query = supabase.from('payments').select(`
    *,
    users!payments_user_id_fkey(full_name, email),
    products(name, price)
  `)
  
  if (userId) {
    query = query.eq('user_id', userId)
  }
  
  const { data, error } = await query.order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export const updatePaymentStatus = async (id: string, status: Payment['status']) => {
  const { data, error } = await supabase
    .from('payments')
    .update({ status })
    .eq('id', id)
    .select()
  
  if (error) throw error
  return data[0]
}

// Analytics operations
export const trackEvent = async (eventType: string, eventData?: any, userId?: string) => {
  const { error } = await supabase
    .from('analytics')
    .insert([{
      user_id: userId,
      event_type: eventType,
      event_data: eventData
    }])
  
  if (error) console.error('Error tracking event:', error)
}

export const getAnalytics = async (startDate?: string, endDate?: string) => {
  let query = supabase
    .from('analytics')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (startDate) {
    query = query.gte('created_at', startDate)
  }
  
  if (endDate) {
    query = query.lte('created_at', endDate)
  }
  
  const { data, error } = await query
  if (error) throw error
  return data
}

export const getDashboardStats = async () => {
  const [articlesCount, productsCount, usersCount, paymentsSum] = await Promise.all([
    supabase.from('articles').select('id', { count: 'exact' }),
    supabase.from('products').select('id', { count: 'exact' }),
    supabase.from('users').select('id', { count: 'exact' }),
    supabase.from('payments').select('amount').eq('status', 'completed')
  ])

  const totalRevenue = paymentsSum.data?.reduce((sum, payment) => sum + payment.amount, 0) || 0

  return {
    totalArticles: articlesCount.count || 0,
    totalProducts: productsCount.count || 0,
    totalUsers: usersCount.count || 0,
    totalRevenue
  }
}
