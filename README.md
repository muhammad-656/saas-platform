# SaaS Platform - React + TypeScript Frontend

A scalable, multi-tenant SaaS platform built with React, TypeScript, Vite, and Tailwind CSS. Features workspace-scoped state isolation, version management, and role-based access control.

## 🚀 Features

### Core Architecture
- **Multi-Tenant Structure**: Users can manage multiple Workspaces, each containing multiple Apps with multiple Versions
- **Workspace-Scoped State**: Redux Toolkit with isolated state that resets when switching workspaces
- **Version Management**: Complete versioning system with undo/redo, diff comparison, and timeline view
- **Role-Based Access Control**: Owner, Admin, Editor, Viewer roles with proper permissions
- **Protected Routing**: Authentication guards with role-based route protection

### Technical Stack
- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom components
- **State Management**: Redux Toolkit with workspace isolation
- **Server State**: React Query for caching and synchronization
- **Routing**: React Router v6 with protected routes
- **HTTP Client**: Axios with interceptors and JWT handling
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation

## 📁 Project Structure

```
src/
├── components/           # Shared UI components
├── features/           # Feature-based modules
│   ├── auth/          # Authentication
│   ├── dashboard/     # Dashboard
│   ├── workspace/     # Workspace management
│   ├── app/          # App management
│   ├── versioning/   # Version control system
│   └── shared/       # Shared features
├── hooks/            # Custom React hooks
├── layouts/          # Layout components
├── pages/           # Page components
├── router/          # Route configuration
├── services/        # API services
├── store/           # Redux store
│   └── slices/      # Redux slices
├── types/           # TypeScript types
└── utils/           # Utility functions
```

## 🛠️ Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   
   Configure:
   ```env
   VITE_API_BASE_URL=http://localhost:3001/api
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## 🏗️ Architecture Details

### Multi-Tenant Structure

The application follows a strict multi-tenant architecture:

- **User**: Global authentication and profile
- **Workspace**: Isolated environments for different organizations/teams
- **App**: Applications within workspaces with their own configurations
- **Version**: Immutable snapshots of app configurations with full history

### State Management

#### Workspace-Scoped State
- Each workspace maintains isolated state
- Switching workspaces automatically resets scoped state
- No page refresh required for workspace switching

#### Redux Slices
- `authSlice`: Global authentication state
- `workspaceSlice`: Workspace management with current workspace tracking
- `appSlice`: App management scoped to current workspace
- `versioningSlice`: Version control with command pattern for undo/redo

#### Versioning System
- **Command Pattern**: Implements undo/redo with past/present/future stacks
- **Immutable Versions**: Every change creates a new version entry
- **Diff Storage**: Shallow diffs for memory optimization
- **Timeline View**: Visual version history with comparison tools

### Routing Structure

```
/login                    # Authentication
/register                 # User registration
/dashboard                # Main dashboard
/workspaces               # Workspace list
/workspace/:id            # Workspace detail
/workspace/:id/apps       # Apps in workspace
/workspace/:id/app/:id    # App detail/configuration
/workspace/:id/app/:id/versions  # Version timeline
```

### Role-Based Access Control

- **Owner**: Full control, can delete workspace, transfer ownership
- **Admin**: Can manage members, apps, and settings
- **Editor**: Can manage apps and their configurations
- **Viewer**: Read-only access to workspace and apps

## 🎨 UI Components

### Design System
- **Tailwind CSS**: Utility-first styling
- **Custom Components**: Reusable UI components with consistent styling
- **Responsive Design**: Mobile-first approach
- **Dark Mode Ready**: CSS variables for theme switching

### Key Components
- `ProtectedRoute`: Authentication and role-based route guards
- `Layout`: Main application layout with sidebar and header
- `QueryProvider`: React Query configuration
- `ReduxProvider`: Redux store provider

## 🔧 Development

### Code Style
- TypeScript strict mode enabled
- ESLint for code quality
- Prettier for formatting (configured)
- Feature-based folder organization

### Best Practices
- Custom hooks for Redux state access
- Optimistic updates for better UX
- Proper error handling and loading states
- Component composition and reusability
- Type safety throughout the application

## 📝 API Integration

### Services Layer
- `ApiService`: Centralized HTTP client with interceptors
- `AuthService`: Authentication and user management
- `WorkspaceService`: Workspace operations
- `AppService`: App management and versioning

### Error Handling
- Global error interceptors
- Automatic token refresh
- Consistent error responses
- User-friendly error messages

## 🚀 Deployment

### Environment Variables
```env
VITE_API_BASE_URL=your-api-url
VITE_APP_NAME=Your App Name
VITE_APP_VERSION=1.0.0
```

### Build Process
```bash
npm run build        # Production build
npm run preview      # Preview production build
```

## 🤝 Contributing

1. Follow the existing code style
2. Add proper TypeScript types
3. Include tests for new features
4. Update documentation
5. Use feature branches for development

## 📄 License

This project is licensed under the MIT License.

---

Built with ❤️ using React, TypeScript, and modern web development best practices.
