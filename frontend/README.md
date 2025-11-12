# Agenda - Contact Management Frontend

Modern and responsive frontend for contact management system built with Vue.js 3.

## Technologies

- **Vue.js 3** - Progressive JavaScript framework
- **Vue Router** - Official router for Vue.js
- **Pinia** - State management
- **Axios** - HTTP client
- **TailwindCSS 4** - Utility-first CSS framework
- **Vite** - Next generation frontend tooling

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── atoms/           # Atomic components (Button, Input, Card, etc.)
│   │   │   ├── BaseButton.vue
│   │   │   ├── BaseInput.vue
│   │   │   ├── BaseCard.vue
│   │   │   ├── BaseAlert.vue
│   │   │   ├── LoadingSpinner.vue
│   │   │   ├── AppLogo.vue
│   │   │   ├── AppHeader.vue
│   │   │   ├── AppFooter.vue
│   │   │   └── MenuComponent.vue
│   │   └── AppLayout.vue    # Main layout wrapper
│   ├── views/
│   │   ├── auth/            # Authentication views
│   │   │   ├── LoginView.vue
│   │   │   ├── RegisterView.vue
│   │   │   └── ForgotPasswordView.vue
│   │   └── ContactsView.vue
│   ├── stores/
│   │   └── auth.js          # Authentication store
│   ├── services/
│   │   ├── api.js           # Axios configuration
│   │   └── authService.js   # Authentication API calls
│   ├── composables/
│   │   └── useNotification.js
│   ├── router/
│   │   └── index.js         # Route definitions and guards
│   ├── App.vue
│   └── main.js
├── .env.example
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Atomic Design Components

All components follow atomic design principles:

### Button Component
```vue
<BaseButton variant="primary" size="md" :loading="false">
  Click me
</BaseButton>
```

**Props:**
- `variant`: primary, secondary, danger, ghost
- `size`: sm, md, lg
- `loading`: boolean
- `disabled`: boolean
- `fullWidth`: boolean

### Input Component
```vue
<BaseInput
  v-model="email"
  type="email"
  label="Email"
  placeholder="your@email.com"
  :error="emailError"
/>
```

**Props:**
- `type`: text, email, password, etc.
- `label`: string
- `placeholder`: string
- `error`: string
- `hint`: string
- `disabled`: boolean
- `required`: boolean
- `showPasswordToggle`: boolean (for password inputs)

### Card Component
```vue
<BaseCard padding="normal" shadow="md" :hover="true">
  <template #header>Card Header</template>
  Card content
  <template #footer>Card Footer</template>
</BaseCard>
```

**Props:**
- `padding`: none, sm, normal, lg
- `shadow`: none, sm, normal, lg, xl
- `hover`: boolean

### Alert Component
```vue
<BaseAlert
  v-model="showAlert"
  type="success"
  title="Success"
  message="Operation completed"
  :closable="true"
/>
```

**Props:**
- `type`: success, error, warning, info
- `title`: string
- `message`: string
- `closable`: boolean

## Features

### Authentication
- Login with email and password
- User registration
- Password recovery
- Session persistence
- Auto-redirect on authentication
- Route guards

### Layout
- Responsive design (mobile, tablet, desktop)
- Header with user menu dropdown
- Footer
- Separate layouts for auth and app pages

### State Management
- Pinia store for authentication
- Persistent user session
- Automatic token management

## Setup

### Prerequisites
- Node.js 20.19.0+ or 22.12.0+
- npm or yarn

### Installation

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and set your API URL:
```env
VITE_API_URL=http://localhost:8000/api
```

3. Run development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## API Integration

The frontend expects the following API endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/me` - Get current user

### Contacts (to be implemented in backend)
- `GET /api/contacts` - List contacts
- `POST /api/contacts` - Create contact
- `GET /api/contacts/:id` - Get contact details
- `PUT /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact

## Customization

### Colors
To customize the color scheme, update TailwindCSS configuration in `tailwind.config.js`.

### Components
All atomic components are in `src/components/atoms/` and can be easily customized or extended.

## Best Practices

- ✅ Atomic design pattern
- ✅ Composition API
- ✅ Responsive design
- ✅ Error handling
- ✅ Loading states
- ✅ Form validation
- ✅ Accessibility considerations
- ✅ Clean code structure

## Next Steps

1. Implement contact CRUD operations
2. Add contact search and filtering
3. Implement pagination
4. Add contact detail view
5. Add contact form with validation
6. Implement phone number management
7. Add data export functionality
