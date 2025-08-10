
# File Structure Documentation

## Project Overview
**Total Files:** 32  
**Complexity Distribution:**
- 🟢 Low (0-3 imports): 18 files
- 🟡 Medium (4-7 imports): 10 files  
- 🔴 High (8+ imports): 4 files

## Directory Structure

```
ayrshaer-cms/
├── .config/
│   └── static-web-server.toml 🟢         # Static server configuration
├── .github/                              # GitHub configuration directory
├── attached_assets/                      # Project documentation assets
│   ├── project-description.txt 🟢        # Project specifications document
│   └── documentation-requirements.txt 🟢 # Documentation task requirements
├── database/
│   └── schema.sql 🟢                     # Supabase database schema with RLS policies
├── src/
│   ├── components/
│   │   ├── AIContentGenerator.tsx 🔴     # AI-powered content generation interface
│   │   ├── LoadingSpinner.tsx 🟢         # Reusable loading animation component
│   │   └── Navbar.tsx 🟡                 # Main navigation bar with auth state
│   ├── lib/
│   │   ├── ai-service.ts 🟡              # OpenAI integration for content generation
│   │   ├── analytics.ts 🟡               # User activity tracking and business insights
│   │   ├── database.ts 🟡                # Supabase database operations
│   │   ├── permissions.ts 🟢             # Role-based access control system
│   │   ├── stripe.ts 🟡                  # Payment processing integration
│   │   └── supabase.ts 🟢                # Supabase client configuration
│   ├── pages/
│   │   ├── AdminDashboard.tsx 🔴         # Administrator control panel
│   │   ├── AnalyticsDashboard.tsx 🔴     # Data visualization and insights
│   │   ├── ContentPortal.tsx 🔴          # Content creation and management
│   │   ├── LandingPage.tsx 🟡            # Thai language homepage
│   │   ├── LoginPage.tsx 🟡              # User authentication form
│   │   ├── PaymentPage.tsx 🟡            # Stripe payment processing
│   │   ├── RegisterPage.tsx 🟡           # User registration form
│   │   └── UserDashboard.tsx 🟡          # User content overview
│   ├── App.tsx 🟡                        # Main application router and auth state
│   ├── index.css 🟢                      # Global styles and Tailwind imports
│   └── main.tsx 🟡                       # React application entry point
├── .env 🟢                               # Environment variables (populated)
├── .env.example 🟢                       # Environment template file
├── .replit 🟢                            # Replit workspace configuration
├── SETUP.md 🟢                           # Detailed setup instructions
├── TASKS.md 🟢                           # Development task breakdown
├── index.html 🟢                         # Vite HTML template
├── package.json 🟡                       # Node.js dependencies and scripts
├── package-lock.json 🟢                  # Locked dependency versions
├── postcss.config.js 🟢                  # PostCSS configuration for Tailwind
├── script.js 🟢                          # Legacy JavaScript file
├── style.css 🟢                          # Legacy CSS file
├── tailwind.config.js 🟢                 # Tailwind CSS configuration
├── tsconfig.json 🟢                      # TypeScript compiler configuration
├── tsconfig.node.json 🟢                 # TypeScript config for Vite
└── vite.config.ts 🟢                     # Vite build tool configuration
```

## File Purpose Analysis

### Core Application Files
- **src/App.tsx**: Main application component handling routing, authentication state, and analytics initialization
- **src/main.tsx**: React application entry point with Supabase client initialization
- **index.html**: Vite HTML template with Thai language support

### Page Components
- **LandingPage.tsx**: Thai-language marketing page featuring service highlights
- **UserDashboard.tsx**: Content statistics, quick actions, and subscription status
- **AdminDashboard.tsx**: System overview, user management, and analytics
- **ContentPortal.tsx**: Article and product creation with AI assistance
- **PaymentPage.tsx**: Stripe integration for subscription upgrades
- **AnalyticsDashboard.tsx**: Business insights with Recharts visualizations

### Shared Components
- **Navbar.tsx**: Responsive navigation with role-based menu items
- **AIContentGenerator.tsx**: Content generation interface with predictive analytics
- **LoadingSpinner.tsx**: Reusable loading state component

### Service Layer
- **lib/supabase.ts**: Database client configuration
- **lib/database.ts**: CRUD operations for articles, products, and users
- **lib/ai-service.ts**: OpenAI integration with Thai language support
- **lib/stripe.ts**: Payment processing and subscription management
- **lib/analytics.ts**: Event tracking and business intelligence
- **lib/permissions.ts**: Role-based access control matrix

### Configuration Files
- **tailwind.config.js**: Thai cultural color palette and Sarabun font
- **vite.config.ts**: Development server and build configuration
- **package.json**: React, TypeScript, Supabase, and Stripe dependencies

### Database
- **database/schema.sql**: PostgreSQL schema with RLS policies for multi-tenant security

## Import Complexity Indicators
🟢 **Low Complexity (0-3 imports)**: Configuration files, utilities, simple components  
🟡 **Medium Complexity (4-7 imports)**: Feature pages, service integrations  
🔴 **High Complexity (8+ imports)**: Main application components, complex dashboards
