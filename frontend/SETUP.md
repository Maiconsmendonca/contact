# Quick Setup Guide

## Installation Steps

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

4. **Access the application:**
Open your browser at `http://localhost:5173`

## Available Pages

### Authentication Pages
- `/login` - User login page
- `/register` - New user registration
- `/forgot-password` - Password recovery

### Application Pages (Requires Authentication)
- `/` - Contacts management (home page)

## Default Test Credentials

When backend is ready, you can use these test credentials:

**Email:** `test@example.com`  
**Password:** `password123`

## File Structure Overview

```
frontend/
├── src/
│   ├── components/atoms/     # Reusable UI components
│   ├── views/                # Page components
│   ├── stores/               # Pinia state management
│   ├── services/             # API communication
│   ├── composables/          # Reusable logic
│   └── router/               # Route definitions
├── .env                      # Environment variables
└── package.json
```

## Key Features Implemented

✅ **Atomic Components:**
- BaseButton - Customizable button component
- BaseInput - Form input with validation
- BaseCard - Card container
- BaseAlert - Alert/notification component
- LoadingSpinner - Loading indicator
- AppLogo - Application logo

✅ **Authentication System:**
- Login page with form validation
- Registration page
- Forgot password flow
- Session persistence
- Route guards

✅ **Responsive Design:**
- Mobile-first approach
- Tablet and desktop layouts
- Responsive navigation
- User menu dropdown

✅ **State Management:**
- Pinia store for auth
- Persistent sessions
- Automatic token handling

## Next Steps

1. **Start the backend server** (PHP API)
2. **Update API URL** in `.env` if needed
3. **Implement contact management** features
4. **Add contact CRUD operations**

## Troubleshooting

### Port already in use
If port 5173 is in use, Vite will automatically try the next available port.

### API Connection Issues
Make sure your backend is running and the `VITE_API_URL` in `.env` is correct.

### Module not found errors
Run `npm install` again to ensure all dependencies are installed.

## Development Tips

- Use browser DevTools to inspect components
- Check Network tab for API calls
- Use Vue DevTools extension for better debugging
- Hot Module Replacement (HMR) is enabled by default
