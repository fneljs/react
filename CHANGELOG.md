# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-01-XX

### Added
- Initial release of @fnel/react package
- `FnelProvider` component for React applications
- `useFnel` hook for general tracking functionality
- `useFunnelTracking` hook for funnel-specific tracking
- Full TypeScript support with comprehensive type definitions
- Automatic SDK loading and initialization
- State synchronization between React components and fnel SDK
- Error handling with customizable callbacks
- Debug information access
- Comprehensive test coverage
- ESLint configuration for code quality
- Rollup build configuration for multiple output formats
- Support for React 16.8+ (hooks)
- Support for Next.js applications
- Auto-initialization option
- Manual initialization support
- Event queuing when SDK is not ready
- Storage management utilities
- Queue management utilities

### Features
- **Easy Integration**: Simple Provider pattern with React hooks
- **Auto-initialization**: Automatically loads and initializes the fnel SDK
- **Funnel Tracking**: Dedicated hooks for funnel step tracking
- **State Management**: Automatic state synchronization with the SDK
- **TypeScript**: Full TypeScript support with comprehensive types
- **Debug Support**: Access to debug information and SDK state
- **Error Handling**: Comprehensive error handling with callbacks
- **Performance**: Efficient state updates and minimal re-renders

### Technical Details
- Built with TypeScript for type safety
- Uses React Context for state management
- Implements React hooks for easy integration
- Supports CommonJS and ES modules
- Includes source maps for debugging
- Comprehensive test suite with Jest
- ESLint configuration for code quality
- Rollup build system for optimal bundle sizes

### Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### React Version Support
- React 16.8+ (hooks support required)
- React 17
- React 18
- Next.js (all versions)

### Installation
```bash
npm install @fnel/react
# or
yarn add @fnel/react
# or
pnpm add @fnel/react
```

### Quick Start
```tsx
import { FnelProvider, useFnel } from '@fnel/react';

function App() {
  return (
    <FnelProvider apiToken="your-api-token">
      <YourApp />
    </FnelProvider>
  );
}

function YourComponent() {
  const { track, isInitialized } = useFnel();
  
  // Use tracking functionality
}
```
