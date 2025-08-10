
# System Architecture

## Overview

Ayrshaer CMS is a modern web application built with a React frontend, Supabase backend, and integrated third-party services for AI and payments. The architecture follows a service-oriented design with clear separation of concerns.

## High-Level Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend       │    │  External APIs  │
│   (React/TS)    │◄──►│   (Supabase)     │◄──►│  (Stripe/OpenAI)│
└─────────────────┘    └──────────────────┘    └─────────────────┘
│                      │                      │
├── Components         ├── Database          ├── Payment Gateway
├── Pages              ├── Authentication    ├── AI Services
├── Services           ├── Real-time         └── Analytics
└── Routing            └── Storage
```

## Frontend Architecture

### Component Hierarchy
```
App.tsx (Router + Auth State)
├── Navbar (Global Navigation)
├── Pages/
│   ├── LandingPage (Public)
│   ├── LoginPage/RegisterPage (Auth)
│   ├── UserDashboard (User Role)
│   ├── AdminDashboard (Admin Role)
│   ├── ContentPortal (Content Management)
│   ├── PaymentPage (Subscriptions)
│   └── AnalyticsDashboard (Insights)
└── Components/
    ├── AIContentGenerator (AI Tools)
    ├── LoadingSpinner (UI States)
    └── [Feature Components]
```

### State Management
- **Authentication State**: Managed by Supabase Auth
- **Component State**: React useState/useEffect
- **Global State**: Context API for user data
- **Form State**: Controlled components with validation

### Routing Structure
```
/ (Landing)
├── /login (Authentication)
├── /register (User Registration)
├── /dashboard (User Dashboard)
├── /admin (Admin Dashboard)
├── /content (Content Portal)
├── /payment (Payment Processing)
└── /analytics (Analytics Dashboard)
```

## Backend Architecture (Supabase)

### Database Schema
```sql
Users (Auth Extended)
├── id (UUID, Primary)
├── email (Unique)
├── role (user|admin)
├── subscription_status (free|premium|enterprise)
└── profile_data

Articles
├── id (UUID, Primary)
├── title, content
├── author_id (Foreign Key → Users)
├── published (Boolean)
└── metadata

Products
├── id (UUID, Primary)
├── name, description, price
├── author_id (Foreign Key → Users)
├── stock, category
└── status

Payments
├── id (UUID, Primary)
├── user_id (Foreign Key → Users)
├── amount, currency
├── stripe_payment_intent_id
└── status

Analytics
├── id (UUID, Primary)
├── user_id (Optional Foreign Key)
├── event_type, event_data
└── timestamp
```

### Row-Level Security (RLS)
```
Users: Own profile access + Admin full access
Articles: Public read + Author CRUD + Admin full
Products: Public read + Author CRUD + Admin full
Payments: Own payments + Admin read
Analytics: Insert all + Admin read
```

### Real-time Features
- **User Authentication**: Real-time auth state changes
- **Content Updates**: Live content modification notifications
- **Analytics**: Real-time event tracking

## API Architecture

### Supabase Client Operations
```typescript
// Authentication
supabase.auth.signUp()
supabase.auth.signIn()
supabase.auth.signOut()

// Database Operations
supabase.from('table').select()
supabase.from('table').insert()
supabase.from('table').update()
supabase.from('table').delete()

// Real-time Subscriptions
supabase.from('table').on('*', callback)
```

### External API Integrations

#### Stripe Payment Flow
```
Frontend → Stripe Elements → Payment Intent → Webhook → Database
                                    ↓
                              Subscription Update
```

#### OpenAI Content Generation
```
User Input → Content Request → OpenAI API → Generated Content → Database
              ↓
        Usage Tracking → Analytics
```

## Security Architecture

### Authentication Flow
```
1. User Registration/Login → Supabase Auth
2. JWT Token Generation → Client Storage
3. Authenticated Requests → Token Validation
4. Role-Based Access → Permission Check
5. Database Operation → RLS Enforcement
```

### Data Protection
- **Client-side**: Input validation, XSS protection
- **Transport**: HTTPS, secure headers
- **Database**: RLS policies, encrypted storage
- **API Keys**: Environment variables, secret management

## Service Layer

### AI Service (`lib/ai-service.ts`)
```typescript
interface AIService {
  generateContent(request: ContentRequest): Promise<Content>
  getPredictiveAnalytics(topic: string): Promise<Analytics>
  checkUsageLimits(userId: string): Promise<UsageInfo>
}
```

### Analytics Service (`lib/analytics.ts`)
```typescript
interface AnalyticsService {
  trackEvent(event: AnalyticsEvent): Promise<void>
  trackPageView(page: string, userId?: string): Promise<void>
  getAnalyticsDashboard(userId?: string): Promise<Analytics>
}
```

### Payment Service (`lib/stripe.ts`)
```typescript
interface PaymentService {
  createPaymentIntent(amount: number): Promise<PaymentIntent>
  createSubscription(priceId: string): Promise<Subscription>
  handleWebhook(event: StripeEvent): Promise<void>
}
```

## Data Flow

### Content Creation Flow
```
User Input → Validation → AI Enhancement (Optional) → Database Storage → Analytics Tracking
```

### Payment Processing Flow
```
Subscription Request → Stripe Checkout → Payment Confirmation → Database Update → Access Grant
```

### Analytics Flow
```
User Action → Event Tracking → Data Processing → Dashboard Display → Business Insights
```

## Performance Optimization

### Frontend Optimization
- **Code Splitting**: Route-based lazy loading
- **Bundle Optimization**: Tree shaking, minification
- **Caching**: Browser cache, service workers
- **Image Optimization**: WebP format, lazy loading

### Backend Optimization
- **Database Indexing**: Optimized queries
- **Connection Pooling**: Supabase managed
- **Caching**: Query result caching
- **CDN**: Static asset delivery

### API Optimization
- **Rate Limiting**: AI API usage controls
- **Request Batching**: Multiple operations
- **Error Handling**: Graceful degradation
- **Monitoring**: Performance tracking

## Scalability Considerations

### Horizontal Scaling
- **Frontend**: CDN distribution, static hosting
- **Backend**: Supabase auto-scaling
- **Database**: Read replicas, connection pooling

### Vertical Scaling
- **Performance Monitoring**: Real-time metrics
- **Resource Optimization**: Memory and CPU usage
- **Database Optimization**: Query performance

## Deployment Architecture

### Development Environment
```
Local Development → Vite Dev Server → Supabase Dev Instance
```

### Production Environment
```
GitHub → Replit Deployment → Supabase Production → External APIs
```

### Environment Configuration
- **Development**: Local .env, test APIs
- **Staging**: Staging Supabase, test Stripe
- **Production**: Production APIs, monitoring

## Monitoring and Observability

### Application Monitoring
- **Error Tracking**: Console errors, API failures
- **Performance Metrics**: Load times, user interactions
- **User Analytics**: Behavior tracking, conversion rates

### Business Intelligence
- **Content Performance**: View counts, engagement
- **Revenue Tracking**: Subscription metrics, payment success
- **User Insights**: Registration funnel, feature usage

This architecture supports the current feature set while providing flexibility for future enhancements and scaling requirements.
