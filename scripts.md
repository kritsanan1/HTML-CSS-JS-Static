
# Scripts Documentation

This document provides detailed information about all available npm scripts in the Ayrshaer CMS project.

## Available Scripts

| Script | Description | Parameters | Example | Troubleshooting |
|--------|-------------|------------|---------|-----------------|
| `dev` | Start development server with hot reload | None | `npm run dev` | Check port 5000 availability, verify .env file |
| `build` | Build production bundle with TypeScript compilation | None | `npm run build` | Clear node_modules if build fails, check TypeScript errors |
| `lint` | Run ESLint for code quality checks | `--fix` (optional) | `npm run lint --fix` | Update ESLint config if rules conflict |
| `preview` | Preview production build locally | None | `npm run preview` | Run `npm run build` first |
| `type-check` | Run TypeScript compiler without emitting files | None | `npm run type-check` | Fix TypeScript errors before committing |
| `check-env` | Validate environment variables setup | None | `npm run check-env` | Ensure .env file exists with required variables |
| `test` | Display manual testing instructions | None | `npm run test` | Follow SETUP.md for testing procedures |

## Detailed Script Information

### Development Scripts

#### `npm run dev`
**Purpose**: Starts the Vite development server with hot module replacement (HMR)

**Output**: 
```
VITE v4.5.14  ready in 309 ms

➜  Local:   http://localhost:5000/
➜  Network: http://172.31.92.66:5000/
➜  press h to show help
```

**Common Issues**:
- Port 5000 in use: Change port in vite.config.ts or kill existing process
- Module not found: Run `npm install` to ensure dependencies are installed
- Environment variables not loading: Check .env file format and variable names

#### `npm run build`
**Purpose**: Creates optimized production build with TypeScript compilation

**Process**:
1. TypeScript compilation (`tsc`)
2. Vite bundling and optimization
3. Asset optimization and minification

**Output Location**: `dist/` directory

**Common Issues**:
- TypeScript errors: Fix type errors shown in output
- Memory issues: Increase Node.js memory limit with `--max-old-space-size=4096`
- Build size too large: Check bundle analyzer and remove unused dependencies

### Quality Assurance Scripts

#### `npm run lint`
**Purpose**: Runs ESLint to check code quality and formatting

**Configuration**: Uses `.eslintrc.js` with React and TypeScript rules

**Auto-fix**: Use `npm run lint -- --fix` to automatically fix formatting issues

**Common Issues**:
- Rule conflicts: Update ESLint configuration
- Unused variables: Remove or prefix with underscore
- Missing dependencies: Install required ESLint plugins

#### `npm run type-check`
**Purpose**: Validates TypeScript types without building

**Benefits**:
- Faster than full build
- Catches type errors early
- CI/CD integration friendly

**Common Issues**:
- Strict mode errors: Adjust tsconfig.json or fix type issues
- Missing type definitions: Install @types packages
- Import path errors: Check relative paths and aliases

### Utility Scripts

#### `npm run preview`
**Purpose**: Serves the production build locally for testing

**Prerequisites**: Must run `npm run build` first

**Use Cases**:
- Test production bundle behavior
- Verify build optimization
- Debug production-only issues

#### `npm run check-env`
**Purpose**: Validates that required environment variables are present

**Checks**:
- Supabase configuration
- Stripe keys
- OpenAI API key

**Output Example**:
```json
{
  "supabase": true,
  "stripe": false,
  "openai": true
}
```

#### `npm run test`
**Purpose**: Displays manual testing instructions

**Output**: Refers to SETUP.md for comprehensive testing procedures

**Testing Areas**:
- User registration and authentication
- Content creation and management
- Payment processing
- AI feature functionality

## Script Combinations

### Development Workflow
```bash
# Start development
npm run dev

# In another terminal, watch for type errors
npm run type-check --watch

# Before committing
npm run lint
npm run type-check
```

### Production Deployment
```bash
# Build and test
npm run build
npm run preview

# Verify quality
npm run lint
npm run type-check
```

### Troubleshooting Workflow
```bash
# Check environment
npm run check-env

# Clean install
rm -rf node_modules package-lock.json
npm install

# Verify setup
npm run type-check
npm run lint
npm run dev
```

## Performance Optimization

### Build Performance
- Use `--mode production` for optimized builds
- Enable `gzip` compression in deployment
- Analyze bundle size with `vite-bundle-analyzer`

### Development Performance
- Use `--host 0.0.0.0` to access from network devices
- Enable source maps for debugging
- Configure proxy for API calls

## CI/CD Integration

### GitHub Actions Example
```yaml
- name: Install dependencies
  run: npm ci

- name: Type check
  run: npm run type-check

- name: Lint
  run: npm run lint

- name: Build
  run: npm run build
```

### Pre-commit Hooks
```json
{
  "husky": {
    "hooks": {
      "pre-commit": "npm run type-check && npm run lint"
    }
  }
}
```

## Environment-Specific Scripts

### Development
```bash
npm run dev              # Start with hot reload
npm run dev -- --debug   # Enable debug logging
```

### Staging
```bash
npm run build
npm run preview          # Test production build
```

### Production
```bash
npm run build           # Create optimized bundle
npm run check-env       # Verify configuration
```

## Custom Script Options

### Vite CLI Options
```bash
npm run dev -- --port 3000        # Change port
npm run dev -- --host 0.0.0.0     # Expose to network
npm run build -- --mode staging   # Custom build mode
```

### ESLint Options
```bash
npm run lint -- --ext .ts,.tsx    # Specific file types
npm run lint -- --fix             # Auto-fix issues
npm run lint -- --quiet           # Only show errors
```

This documentation should be updated whenever new scripts are added or existing scripts are modified.
