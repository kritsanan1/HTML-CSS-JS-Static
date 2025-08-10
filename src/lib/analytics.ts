
// Analytics tracking service for business insights

export interface AnalyticsEvent {
  event_type: string
  user_id?: string
  event_data?: Record<string, any>
  timestamp?: Date
}

export interface UserActivity {
  page_views: number
  content_created: number
  content_viewed: number
  payments_made: number
  last_active: Date
}

// Track events to Supabase
export const trackEvent = async (event: AnalyticsEvent) => {
  try {
    const { supabase } = await import('./supabase')
    
    await supabase
      .from('analytics')
      .insert({
        event_type: event.event_type,
        user_id: event.user_id,
        event_data: event.event_data || {},
        created_at: event.timestamp || new Date().toISOString()
      })
  } catch (error) {
    console.error('Analytics tracking error:', error)
  }
}

// Track page views
export const trackPageView = (page: string, userId?: string) => {
  trackEvent({
    event_type: 'page_view',
    user_id: userId,
    event_data: { page, url: window.location.href }
  })
}

// Track content creation
export const trackContentCreation = (contentType: string, contentId: string, userId?: string) => {
  trackEvent({
    event_type: 'content_created',
    user_id: userId,
    event_data: { content_type: contentType, content_id: contentId }
  })
}

// Track content views
export const trackContentView = async (contentType: string, contentId: string, userId?: string) => {
  try {
    const { supabase } = await import('./supabase')
    
    // Insert into content_views table
    await supabase
      .from('content_views')
      .insert({
        user_id: userId,
        [contentType === 'article' ? 'article_id' : 'product_id']: contentId,
        ip_address: await getUserIP(),
        user_agent: navigator.userAgent
      })
      
    // Also track as analytics event
    trackEvent({
      event_type: 'content_viewed',
      user_id: userId,
      event_data: { content_type: contentType, content_id: contentId }
    })
  } catch (error) {
    console.error('Content view tracking error:', error)
  }
}

// Track payment events
export const trackPayment = (amount: number, status: string, userId?: string) => {
  trackEvent({
    event_type: 'payment_attempt',
    user_id: userId,
    event_data: { amount, status, currency: 'THB' }
  })
}

// Track AI usage
export const trackAIUsage = (feature: string, success: boolean, userId?: string) => {
  trackEvent({
    event_type: 'ai_feature_used',
    user_id: userId,
    event_data: { feature, success }
  })
}

// Get user IP for analytics (simplified)
async function getUserIP(): Promise<string | null> {
  try {
    const response = await fetch('https://api.ipify.org?format=json')
    const data = await response.json()
    return data.ip
  } catch {
    return null
  }
}

// Get analytics dashboard data
export const getAnalyticsDashboard = async (userId?: string, isAdmin = false) => {
  try {
    const { supabase } = await import('./supabase')
    
    if (isAdmin) {
      // Admin gets all analytics
      const { data: events } = await supabase
        .from('analytics')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(1000)
        
      const { data: contentViews } = await supabase
        .from('content_views')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(1000)
        
      return { events, contentViews }
    } else {
      // Users get their own analytics
      const { data: events } = await supabase
        .from('analytics')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(100)
        
      return { events, contentViews: [] }
    }
  } catch (error) {
    console.error('Analytics dashboard error:', error)
    return { events: [], contentViews: [] }
  }
}

// Get user activity summary
export const getUserActivity = async (userId: string): Promise<UserActivity> => {
  try {
    const { supabase } = await import('./supabase')
    
    const { data: events } = await supabase
      .from('analytics')
      .select('event_type, created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      
    const pageViews = events?.filter(e => e.event_type === 'page_view').length || 0
    const contentCreated = events?.filter(e => e.event_type === 'content_created').length || 0
    const contentViewed = events?.filter(e => e.event_type === 'content_viewed').length || 0
    const paymentsMade = events?.filter(e => e.event_type === 'payment_attempt').length || 0
    const lastActive = events?.[0]?.created_at ? new Date(events[0].created_at) : new Date()
    
    return {
      page_views: pageViews,
      content_created: contentCreated,
      content_viewed: contentViewed,
      payments_made: paymentsMade,
      last_active: lastActive
    }
  } catch (error) {
    console.error('User activity error:', error)
    return {
      page_views: 0,
      content_created: 0,
      content_viewed: 0,
      payments_made: 0,
      last_active: new Date()
    }
  }
}

// Initialize Google Analytics (optional)
export const initializeGA = () => {
  const gaId = import.meta.env.VITE_GOOGLE_ANALYTICS_ID
  if (gaId && gaId !== 'your_ga_tracking_id') {
    // Load GA script
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
    document.head.appendChild(script)
    
    // Initialize GA
    window.dataLayer = window.dataLayer || []
    function gtag(...args: any[]) {
      window.dataLayer.push(args)
    }
    gtag('js', new Date())
    gtag('config', gaId)
    
    // Make gtag globally available
    ;(window as any).gtag = gtag
  }
}

// Track GA events
export const trackGAEvent = (action: string, category: string, label?: string) => {
  if ((window as any).gtag) {
    ;(window as any).gtag('event', action, {
      event_category: category,
      event_label: label
    })
  }
}
