
import { User } from './database'

export type Permission = 
  | 'create_content' 
  | 'edit_own_content' 
  | 'delete_own_content'
  | 'edit_any_content'
  | 'delete_any_content'
  | 'view_analytics'
  | 'view_advanced_analytics'
  | 'manage_users'
  | 'manage_payments'
  | 'use_ai_tools'
  | 'unlimited_content'

export type SubscriptionTier = 'free' | 'premium' | 'enterprise'
export type UserRole = 'user' | 'admin'

// Content limits per subscription tier
export const CONTENT_LIMITS = {
  free: {
    articles: 5,
    products: 10,
    ai_generations: 0
  },
  premium: {
    articles: -1, // unlimited
    products: -1,
    ai_generations: 100
  },
  enterprise: {
    articles: -1,
    products: -1,
    ai_generations: -1
  }
}

// Permission matrix
const PERMISSIONS: Record<UserRole, Record<SubscriptionTier, Permission[]>> = {
  user: {
    free: [
      'create_content',
      'edit_own_content', 
      'delete_own_content',
      'view_analytics'
    ],
    premium: [
      'create_content',
      'edit_own_content',
      'delete_own_content', 
      'view_analytics',
      'use_ai_tools',
      'unlimited_content'
    ],
    enterprise: [
      'create_content',
      'edit_own_content',
      'delete_own_content',
      'view_analytics',
      'view_advanced_analytics', 
      'use_ai_tools',
      'unlimited_content'
    ]
  },
  admin: {
    free: [
      'create_content',
      'edit_own_content',
      'edit_any_content',
      'delete_own_content',
      'delete_any_content',
      'view_analytics',
      'view_advanced_analytics',
      'manage_users',
      'manage_payments'
    ],
    premium: [
      'create_content',
      'edit_own_content',
      'edit_any_content',
      'delete_own_content', 
      'delete_any_content',
      'view_analytics',
      'view_advanced_analytics',
      'manage_users',
      'manage_payments',
      'use_ai_tools',
      'unlimited_content'
    ],
    enterprise: [
      'create_content',
      'edit_own_content',
      'edit_any_content',
      'delete_own_content',
      'delete_any_content', 
      'view_analytics',
      'view_advanced_analytics',
      'manage_users',
      'manage_payments',
      'use_ai_tools',
      'unlimited_content'
    ]
  }
}

/**
 * Check if user has specific permission
 */
export const hasPermission = (
  user: User | null, 
  permission: Permission
): boolean => {
  if (!user) return false
  
  const userPermissions = PERMISSIONS[user.role]?.[user.subscription_status] || []
  return userPermissions.includes(permission)
}

/**
 * Check if user can create more content of specific type
 */
export const canCreateContent = (
  user: User | null, 
  contentType: 'articles' | 'products',
  currentCount: number
): boolean => {
  if (!user) return false
  
  // Check basic permission first
  if (!hasPermission(user, 'create_content')) return false
  
  // Check limits
  const limits = CONTENT_LIMITS[user.subscription_status]
  const limit = limits[contentType]
  
  // -1 means unlimited
  return limit === -1 || currentCount < limit
}

/**
 * Get content limits for user
 */
export const getContentLimits = (user: User | null) => {
  if (!user) return CONTENT_LIMITS.free
  return CONTENT_LIMITS[user.subscription_status]
}

/**
 * Check if user can use AI features
 */
export const canUseAI = (user: User | null): boolean => {
  return hasPermission(user, 'use_ai_tools')
}

/**
 * Get AI generation limits
 */
export const getAILimits = (user: User | null) => {
  if (!user) return { monthly: 0, remaining: 0 }
  
  const limits = CONTENT_LIMITS[user.subscription_status]
  const monthly = limits.ai_generations
  
  return {
    monthly: monthly === -1 ? 'unlimited' : monthly,
    remaining: monthly === -1 ? 'unlimited' : monthly // TODO: implement usage tracking
  }
}

/**
 * Check if user is admin
 */
export const isAdmin = (user: User | null): boolean => {
  return user?.role === 'admin'
}

/**
 * Check if user can manage other users
 */
export const canManageUsers = (user: User | null): boolean => {
  return hasPermission(user, 'manage_users')
}

/**
 * Check if user can view advanced analytics
 */
export const canViewAdvancedAnalytics = (user: User | null): boolean => {
  return hasPermission(user, 'view_advanced_analytics')
}

/**
 * Get subscription features for display
 */
export const getSubscriptionFeatures = (tier: SubscriptionTier) => {
  const features = {
    free: [
      'สร้างบทความได้ 5 ชิ้น',
      'สร้างสินค้าได้ 10 ชิ้น', 
      'สถิติพื้นฐาน',
      'การสนับสนุนผ่านอีเมล'
    ],
    premium: [
      'สร้างเนื้อหาไม่จำกัด',
      'เครื่องมือ AI (100 ครั้ง/เดือน)',
      'สถิติขั้นสูง',
      'การสนับสนุนลำดับความสำคัญ',
      'ส่งออกข้อมูล'
    ],
    enterprise: [
      'ฟีเจอร์ทั้งหมดของพรีเมียม', 
      'AI ไม่จำกัด',
      'การวิเคราะห์ขั้นสูง',
      'การสนับสนุนเฉพาะบุคคล',
      'API Access',
      'การปรับแต่งขั้นสูง'
    ]
  }
  
  return features[tier] || features.free
}

/**
 * Check content ownership
 */
export const isContentOwner = (user: User | null, authorId: string): boolean => {
  return user?.id === authorId
}

/**
 * Check if user can edit specific content
 */
export const canEditContent = (user: User | null, authorId: string): boolean => {
  if (!user) return false
  
  // Can edit own content
  if (isContentOwner(user, authorId) && hasPermission(user, 'edit_own_content')) {
    return true
  }
  
  // Can edit any content (admin only)
  return hasPermission(user, 'edit_any_content')
}

/**
 * Check if user can delete specific content
 */
export const canDeleteContent = (user: User | null, authorId: string): boolean => {
  if (!user) return false
  
  // Can delete own content
  if (isContentOwner(user, authorId) && hasPermission(user, 'delete_own_content')) {
    return true
  }
  
  // Can delete any content (admin only) 
  return hasPermission(user, 'delete_any_content')
}
