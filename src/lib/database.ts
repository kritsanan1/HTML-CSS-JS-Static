
import { supabase } from './supabase'

export interface Article {
  id?: string
  title: string
  content: string
  author_id: string
  published: boolean
  created_at?: string
  updated_at?: string
}

export interface Product {
  id?: string
  name: string
  description: string
  price: number
  image_url: string
  author_id: string
  created_at?: string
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

export const getArticles = async (userId?: string) => {
  let query = supabase.from('articles').select('*')
  
  if (userId) {
    query = query.eq('author_id', userId)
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

// Product operations
export const createProduct = async (product: Omit<Product, 'id' | 'created_at'>) => {
  const { data, error } = await supabase
    .from('products')
    .insert([product])
    .select()
  
  if (error) throw error
  return data[0]
}

export const getProducts = async (userId?: string) => {
  let query = supabase.from('products').select('*')
  
  if (userId) {
    query = query.eq('author_id', userId)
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
