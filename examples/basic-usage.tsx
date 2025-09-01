import { FnelProvider, useFnel } from '@fnel/react';
import React, { useEffect } from 'react';

// Example component that uses the fnel hook
function LandingPage() {
  const { track, isInitialized, userId } = useFnel();

  useEffect(() => {
    if (isInitialized) {
      // Track landing page view
      track({
        name: 'landing_page',
        step: 1,
        funnel: 'abc123def'
      }).catch(error => {
        console.error('Failed to track landing page:', error);
      });
    }
  }, [isInitialized, track]);

  return (
    <div>
      <h1>Welcome to our landing page!</h1>
      <p>User ID: {userId || 'Loading...'}</p>
      <p>Status: {isInitialized ? 'Ready' : 'Initializing...'}</p>
    </div>
  );
}

// Example component for tracking form interactions
function SignupForm() {
  const { track, isInitialized } = useFnel();

  const handleEmailFocus = async () => {
    if (isInitialized) {
      await track({
        name: 'email_field_focused',
        step: 2,
        funnel: 'abc123def'
      });
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isInitialized) {
      try {
        await track({
          name: 'signup_form_submitted',
          step: 3,
          funnel: 'abc123def',
          source: 'landing_page'
        });
        
        // Continue with form submission logic
        console.log('Form submitted and tracked!');
      } catch (error) {
        console.error('Failed to track form submission:', error);
      }
    }
  };

  return (
    <form onSubmit={handleFormSubmit}>
      <input
        type="email"
        placeholder="Enter your email"
        onFocus={handleEmailFocus}
        required
      />
      <button type="submit">Sign Up</button>
    </form>
  );
}

// Main app component
function App() {
  return (
    <FnelProvider 
      apiToken="your-api-token-here"
      onInit={(result) => console.log('fnel initialized:', result)}
      onError={(error) => console.error('fnel error:', error)}
    >
      <div>
        <LandingPage />
        <SignupForm />
      </div>
    </FnelProvider>
  );
}

export default App;
