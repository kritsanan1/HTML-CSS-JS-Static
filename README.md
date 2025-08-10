
# Ayrshaer CMS

**ระบบจัดการเนื้อหาที่ทรงพลัง สำหรับธุรกิจและผู้สร้างเนื้อหาในประเทศไทย**

A powerful cross-platform content management system with integrated payments, analytics, AI-driven personalization, and advanced content creation features designed for Thai businesses and content creators.

## 🚀 Features

- **🔐 Multi-Role Authentication**: User and admin roles with Supabase Auth
- **📝 Content Management**: Articles and products with rich text editing
- **💳 Payment Integration**: Stripe-powered subscription management
- **📊 Analytics Dashboard**: Business insights with AI-driven personalization
- **🤖 AI Content Creation**: OpenAI-powered content generation in Thai and English
- **📈 Predictive Analytics**: Market insights and content performance forecasting
- **🎨 Thai Cultural Design**: Beautiful UI with Thai typography and colors
- **📱 Mobile-First**: Responsive design optimized for all devices

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with Thai cultural themes
- **Backend**: Supabase (PostgreSQL + Auth + RLS)
- **Payments**: Stripe
- **AI**: OpenAI GPT-3.5-turbo
- **Analytics**: Custom tracking + Google Analytics
- **Charts**: Recharts
- **Deployment**: Replit

## 📋 Technical Requirements

### System Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v8.0.0 or higher
- **Modern Browser**: Chrome 90+, Firefox 88+, Safari 14+

### Required Services
- **Supabase Account**: Database and authentication
- **Stripe Account**: Payment processing
- **OpenAI Account**: AI content generation (optional for basic features)

### Environment Variables

Create a `.env` file with the following variables:

```env
# Supabase Configuration (Required)
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here

# Stripe Configuration (Required for payments)
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key

# OpenAI Configuration (Required for AI features)
VITE_OPENAI_API_KEY=sk-your_openai_api_key

# Analytics (Optional)
VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
VITE_MIXPANEL_TOKEN=your_mixpanel_token
```

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ayrshaer-cms
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Supabase
1. Create a new project at [supabase.com](https://supabase.com)
2. Copy the project URL and anon key to your `.env` file
3. Run the database schema:
   ```sql
   -- Copy and execute the content from database/schema.sql
   ```

### 4. Configure Stripe
1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Get your API keys from the dashboard
3. Add them to your `.env` file

### 5. Set Up OpenAI (Optional)
1. Create an account at [platform.openai.com](https://platform.openai.com)
2. Generate an API key
3. Add it to your `.env` file

### 6. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:5000` to see your application.

## 🔧 Development Guidelines

### Code Style
- **TypeScript**: Strict mode enabled
- **ESLint**: Configure with React and TypeScript rules
- **Prettier**: 2-space indentation, semicolons, single quotes
- **Imports**: Group external, internal, and relative imports

### Git Workflow
- **Branch Naming**: `[type]/[ticket-number]-[description]`
  - `feature/CMS-123-ai-content-generator`
  - `bugfix/CMS-456-payment-validation`
  - `hotfix/CMS-789-security-patch`

### Pull Request Template
```markdown
## Changes
- [ ] Description of changes made
- [ ] Impact on existing functionality

## Testing
- [ ] Unit tests added/updated
- [ ] Manual testing completed
- [ ] Cross-browser testing

## Screenshots
[Add relevant screenshots here]

## Review Checklist
- [ ] Code follows style guidelines
- [ ] No console.log statements
- [ ] Error handling implemented
- [ ] Documentation updated
```

### Component Structure
```
src/components/
├── ComponentName/
│   ├── index.tsx          # Main component
│   ├── ComponentName.tsx  # Implementation
│   ├── types.ts          # TypeScript interfaces
│   └── utils.ts          # Component-specific utilities
```

## 🚀 Deployment

### Replit Deployment
1. **Push to Git**: Ensure all changes are committed
2. **Environment Variables**: Update production values in Replit Secrets
3. **Build**: Run `npm run build`
4. **Deploy**: Use Replit's deployment feature

### Environment-Specific Configuration

#### Development
```bash
npm run dev        # Start dev server
npm run lint       # Run ESLint
npm run type-check # TypeScript checking
```

#### Production
```bash
npm run build      # Build for production
npm run preview    # Preview production build
```

### Required Credentials

#### Supabase
- Project URL and anon key
- Database access for schema updates
- Authentication provider configuration

#### Stripe
- Publishable and secret keys
- Webhook endpoints for payment events
- Product/price IDs for subscriptions

#### OpenAI
- API key with billing enabled
- Usage monitoring and rate limits

## 🔒 Security Considerations

### Row-Level Security (RLS)
- All tables have RLS enabled
- Users can only access their own content
- Admins have elevated permissions
- Anonymous users have read-only access to published content

### API Security
- Environment variables for sensitive data
- Supabase Auth for user authentication
- Stripe webhooks for payment verification
- Rate limiting for AI API calls

### Data Protection
- Input validation on all forms
- XSS protection with React
- CSRF protection via Supabase
- Secure password storage

## 📊 Monitoring & Analytics

### Built-in Analytics
- User activity tracking
- Content performance metrics
- Payment conversion rates
- AI usage statistics

### External Services
- Google Analytics for web analytics
- Mixpanel for user behavior tracking
- Stripe Dashboard for payment analytics
- Supabase Dashboard for database monitoring

## 🐛 Troubleshooting

### Common Issues

#### Supabase Connection Failed
```bash
# Check environment variables
npm run check-env

# Verify project status
# Visit your Supabase dashboard
```

#### Stripe Payments Not Working
- Verify test/live key consistency
- Check webhook endpoints in Stripe dashboard
- Ensure proper CORS configuration

#### AI Features Unavailable
- Verify OpenAI API key validity
- Check billing and usage limits
- Confirm subscription tier access

#### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Type checking
npm run type-check
```

## 📚 Documentation

- **[Setup Guide](SETUP.md)**: Detailed setup instructions
- **[File Structure](filesExplainer.md)**: Codebase organization
- **[Architecture](architecture.md)**: System design overview
- **[Scripts](scripts.md)**: Available npm scripts
- **[API Documentation](api.md)**: Backend API reference

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Code Review Criteria
- Code quality and readability
- Test coverage for new features
- Documentation updates
- Performance considerations
- Security implications

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Supabase**: Backend infrastructure
- **Stripe**: Payment processing
- **OpenAI**: AI content generation
- **Tailwind CSS**: Styling framework
- **React**: Frontend framework

## 📞 Support

- **Documentation**: Check the docs directory
- **Issues**: Create an issue on GitHub
- **Discussions**: Use GitHub Discussions for questions

---

**Built with ❤️ for the Thai business community**
