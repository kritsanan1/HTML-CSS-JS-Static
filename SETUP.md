
# Ayrshaer CMS Setup Guide

## 1. Supabase Database Setup

### Step 1: Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create an account
2. Create a new project
3. Wait for the project to be fully provisioned

### Step 2: Run Database Schema
1. Navigate to SQL Editor in your Supabase dashboard
2. Copy the entire content from `database/schema.sql`
3. Paste and execute the SQL to create all tables, policies, and functions

### Step 3: Configure Authentication
1. Go to Authentication > Settings
2. Enable email authentication
3. Optionally enable social providers (Google, GitHub, etc.)
4. Set up email templates in Authentication > Templates

## 2. Environment Variables Setup

Update your `.env` file with actual values:

```env
# Supabase (Required)
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here

# Stripe (Required for payments)
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key

# OpenAI (Required for AI features)
VITE_OPENAI_API_KEY=sk-your_openai_api_key

# Analytics (Optional)
VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
VITE_MIXPANEL_TOKEN=your_mixpanel_token
```

## 3. Stripe Setup

### Step 1: Create Stripe Account
1. Go to [stripe.com](https://stripe.com) and create an account
2. Complete account verification
3. Get your API keys from the Dashboard

### Step 2: Configure Webhooks (Optional)
1. In Stripe Dashboard, go to Developers > Webhooks
2. Add endpoint for your deployed app
3. Select events: `payment_intent.succeeded`, `payment_intent.payment_failed`

## 4. OpenAI Setup

### Step 1: Get API Key
1. Go to [platform.openai.com](https://platform.openai.com)
2. Create an account and add billing information
3. Generate an API key in API Keys section

### Step 2: Set Usage Limits
1. Set monthly spending limits to control costs
2. Monitor usage in the Usage section

## 5. Testing User Flows

### Test Registration Flow
1. Start the dev server: `npm run dev`
2. Navigate to `/register`
3. Create a test account
4. Verify email functionality
5. Check that user profile is created in Supabase

### Test Content Creation
1. Login with test account
2. Go to Content Portal
3. Create articles and products
4. Test permissions (free vs premium features)

### Test Payment Flow
1. Ensure Stripe test mode is enabled
2. Use test card numbers: `4242 4242 4242 4242`
3. Test subscription upgrades
4. Verify payment records in database

### Test AI Features
1. Upgrade test user to premium
2. Test AI content generation
3. Verify API calls and rate limiting

## 6. Production Deployment

### Step 1: Update Environment Variables
- Switch to production Stripe keys
- Update Supabase URLs if using different project
- Set production OpenAI key with appropriate limits

### Step 2: Configure Analytics
- Set up Google Analytics property
- Configure Mixpanel project
- Test event tracking

### Step 3: Set Up Monitoring
- Configure Sentry for error tracking
- Set up uptime monitoring
- Configure alerts for payment failures

## 7. Admin User Setup

### Create First Admin User
1. Register a user account normally
2. In Supabase, go to Table Editor > users
3. Find your user and change `role` to `'admin'`
4. Change `subscription_status` to `'enterprise'`

## 8. Content Policies

### Row Level Security
- All tables have RLS enabled
- Users can only access their own content
- Admins have full access
- Anonymous users can view published content

### Subscription Limits
- Free: 5 articles, 10 products, no AI
- Premium: Unlimited content, 100 AI generations/month
- Enterprise: Unlimited everything

## Troubleshooting

### Common Issues

1. **Supabase Connection Failed**
   - Check URL and anon key are correct
   - Verify project is not paused
   - Check network connectivity

2. **Stripe Payments Not Working**
   - Verify test/live mode consistency
   - Check webhook endpoints
   - Validate API keys

3. **AI Features Not Working**
   - Check OpenAI API key validity
   - Verify billing is set up
   - Check rate limits and quotas

4. **Authentication Issues**
   - Check email templates are configured
   - Verify redirect URLs in Supabase
   - Check RLS policies

### Support
- Check Supabase docs: [docs.supabase.com](https://docs.supabase.com)
- Stripe documentation: [stripe.com/docs](https://stripe.com/docs)
- OpenAI documentation: [platform.openai.com/docs](https://platform.openai.com/docs)
