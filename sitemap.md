
# Sitemap & Navigation

## Application Sitemap

### Public Routes
```
/ (Landing Page)
├── Features overview in Thai
├── Pricing information
├── Contact details
└── Call-to-action buttons
    ├── เริ่มใช้งานฟรี → /register
    └── เข้าสู่ระบบ → /login
```

### Authentication Routes
```
/login (Login Page)
├── Email/password form
├── Social login options
├── "ลืมรหัสผ่าน?" link
└── "สมัครสมาชิก" → /register

/register (Registration Page)
├── Registration form
├── Terms acceptance
├── Email verification notice
└── "เข้าสู่ระบบ" → /login
```

### User Routes (Authenticated)
```
/dashboard (User Dashboard)
├── Content statistics
├── Recent activity
├── Quick actions
│   ├── สร้างบทความใหม่ → /content?type=article
│   ├── เพิ่มสินค้า → /content?type=product
│   └── ดูข้อมูลการขาย → /analytics
├── Subscription status
└── AI usage summary

/content (Content Portal)
├── Navigation tabs
│   ├── บทความ (Articles)
│   ├── สินค้า (Products)
│   └── เครื่องมือ AI (AI Tools)
├── Content creation forms
├── Content management table
├── AI content generator
└── Content preview/edit modes

/payment (Payment Page)
├── Subscription plans
│   ├── Free (ฟรี)
│   ├── Premium (พรีเมียม)
│   └── Enterprise (องค์กร)
├── Stripe payment form
├── Payment history
└── Subscription management

/analytics (Analytics Dashboard)
├── Content performance
├── User engagement metrics
├── Revenue tracking
└── Predictive insights
```

### Admin Routes (Admin Role Only)
```
/admin (Admin Dashboard)
├── System overview
├── User management
│   ├── User list with filters
│   ├── Role assignment
│   └── Subscription management
├── Content moderation
│   ├── All articles review
│   ├── Product approval
│   └── Content analytics
├── Payment overview
│   ├── Revenue dashboard
│   ├── Transaction history
│   └── Subscription analytics
└── System settings
```

## User Journey Mapping

### New User Journey
```
1. Landing Page → Learn about features
2. Register → Create account
3. Email Verification → Confirm email
4. Dashboard → View welcome tutorial
5. Content Portal → Create first content
6. Payment (Optional) → Upgrade subscription
```

### Returning User Journey
```
1. Login → Authenticate
2. Dashboard → View updates
3. Content Portal → Manage content
4. Analytics → Review performance
5. Payment (Optional) → Manage subscription
```

### Admin User Journey
```
1. Login → Authenticate as admin
2. Admin Dashboard → System overview
3. User Management → Monitor users
4. Content Moderation → Review content
5. Analytics → Business insights
```

## Navigation Structure

### Primary Navigation (Navbar)
```
Logo (Ayrshaer CMS) → /
├── [Authenticated Users]
│   ├── แดชบอร์ด → /dashboard
│   ├── เนื้อหา → /content
│   ├── การชำระเงิน → /payment
│   ├── การวิเคราะห์ → /analytics
│   ├── [Admin Only] ผู้ดูแล → /admin
│   └── ออกจากระบบ → logout
└── [Unauthenticated]
    ├── เข้าสู่ระบบ → /login
    └── สมัครสมาชิก → /register
```

### Breadcrumb Navigation
```
หน้าแรก / แดชบอร์ด
หน้าแรก / เนื้อหา / สร้างบทความ
หน้าแรก / การวิเคราะห์ / รายงานประจำเดือน
หน้าแรก / ผู้ดูแล / จัดการผู้ใช้
```

### Mobile Navigation
```
☰ Menu
├── แดชบอร์ด
├── เนื้อหา
├── การชำระเงิน
├── การวิเคราะห์
├── [Admin] ผู้ดูแล
└── ออกจากระบบ
```

## Page-Specific Navigation

### Content Portal Tabs
```
เนื้อหา (Content)
├── บทความทั้งหมด (All Articles)
├── สินค้าทั้งหมด (All Products)
├── สร้างใหม่ (Create New)
└── เครื่องมือ AI (AI Tools)
```

### Analytics Dashboard Sections
```
การวิเคราะห์ (Analytics)
├── ภาพรวม (Overview)
├── เนื้อหา (Content Performance)
├── ผู้ใช้ (User Engagement)
├── รายได้ (Revenue)
└── การคาดการณ์ (Predictions)
```

### Admin Dashboard Sections
```
ผู้ดูแลระบบ (Admin)
├── ภาพรวมระบบ (System Overview)
├── จัดการผู้ใช้ (User Management)
├── ตรวจสอบเนื้อหา (Content Moderation)
├── การเงิน (Financial Overview)
└── การตั้งค่า (Settings)
```

## Route Parameters & Query Strings

### Content Routes
```
/content
├── ?type=article (Article creation/editing)
├── ?type=product (Product creation/editing)
├── ?id=uuid (Edit specific content)
└── ?filter=published (Filter content)
```

### Analytics Routes
```
/analytics
├── ?period=month (Time period filter)
├── ?type=content (Analytics type)
└── ?export=csv (Data export)
```

### Admin Routes
```
/admin
├── ?section=users (Admin section)
├── ?user=uuid (Specific user management)
└── ?action=moderate (Content moderation)
```

## SEO & Accessibility

### Meta Information
```
/ (Landing)
├── Title: "Ayrshaer CMS - ระบบจัดการเนื้อหาที่ทรงพลัง"
├── Description: "แพลตฟอร์มจัดการเนื้อหาพร้อม AI และระบบชำระเงิน"
└── Keywords: "CMS, Thailand, AI, Content Management"

/dashboard
├── Title: "แดชบอร์ด - Ayrshaer CMS"
├── Description: "จัดการเนื้อหาและติดตามผลงานของคุณ"
└── Private: true
```

### Accessibility Features
- **Keyboard Navigation**: All interactive elements accessible via keyboard
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Focus Management**: Clear focus indicators and logical tab order
- **Language Support**: Thai language attributes and proper typography

## Error & Fallback Routes

### Error Pages
```
/404 → หน้าที่ไม่พบ (Page Not Found)
/403 → ไม่มีสิทธิ์เข้าถึง (Access Forbidden)
/500 → เกิดข้อผิดพลาดของระบบ (Server Error)
```

### Protected Route Redirects
```
Unauthenticated user → /dashboard → /login
Non-admin user → /admin → /dashboard
Unverified email → Any route → Email verification notice
```

## Navigation State Management

### Active States
- Current page highlighted in navigation
- Breadcrumb showing current location
- Tab states in multi-tab interfaces

### Loading States
- Navigation skeleton during route transitions
- Progress indicators for data-heavy pages
- Smooth transitions between routes

### Error States
- Network error handling
- Graceful degradation for offline mode
- Retry mechanisms for failed navigation

This comprehensive sitemap ensures users can efficiently navigate the application while maintaining clear information architecture and accessibility standards.
