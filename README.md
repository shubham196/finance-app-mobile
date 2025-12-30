# Finance Mobile App

A production-ready React Native boilerplate built with Expo, TypeScript, and modern best practices.

## Tech Stack

- **React Native** (latest stable)
- **Expo** (managed workflow)
- **TypeScript**
- **React Navigation** (Native Stack)
- **Zustand** (state management)
- **Axios** (HTTP client)
- **React Hook Form** (form handling)
- **Zod** (schema validation)
- **ESLint + Prettier** (code quality)

## Project Structure

```
src/
 ├── app/
 │    ├── navigation/
 │    │    ├── RootNavigator.tsx
 │    │    ├── AuthNavigator.tsx
 │    │    └── AppNavigator.tsx
 │    └── index.tsx
 │
 ├── components/
 │    ├── ui/
 │    │    ├── Button.tsx
 │    │    ├── Input.tsx
 │    │    └── Loader.tsx
 │    └── layout/
 │         └── ScreenWrapper.tsx
 │
 ├── screens/
 │    ├── auth/
 │    │    ├── LoginScreen.tsx
 │    │    └── RegisterScreen.tsx
 │    └── home/
 │         └── HomeScreen.tsx
 │
 ├── store/
 │    └── auth.store.ts
 │
 ├── services/
 │    ├── api.ts
 │    └── auth.service.ts
 │
 ├── hooks/
 │    └── useAuth.ts
 │
 ├── utils/
 │    ├── constants.ts
 │    └── storage.ts
 │
 ├── theme/
 │    ├── colors.ts
 │    ├── spacing.ts
 │    └── typography.ts
 │
 └── types/
      └── navigation.ts
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

3. Run on your platform:

```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## Environment Variables

Create a `.env` file in the root directory:

```
EXPO_PUBLIC_API_URL=https://api.example.com
```

## Features

- ✅ TypeScript support with strict type checking
- ✅ Absolute imports configured
- ✅ Navigation with authentication flow
- ✅ State management with Zustand
- ✅ Form handling with React Hook Form + Zod
- ✅ API client with interceptors
- ✅ AsyncStorage integration
- ✅ Reusable UI components
- ✅ Theme system (colors, spacing, typography)
- ✅ ESLint + Prettier configuration
- ✅ Safe area handling

## Code Quality

Run linting and formatting:

```bash
# Lint
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

## Navigation

The app uses React Navigation with a root navigator that switches between:
- **Auth Navigator**: Login and Register screens
- **App Navigator**: Authenticated app screens

Navigation is fully typed with TypeScript.

## State Management

Zustand is used for global state management. The auth store handles:
- Authentication state
- User data
- Login/Register/Logout actions
- Persistent storage

## License

MIT

