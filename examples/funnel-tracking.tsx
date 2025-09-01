import { FnelProvider, useFunnelTracking } from '@fnel/react';
import React, { useState } from 'react';

// Example component using the funnel tracking hook
function EcommerceFunnel() {
  const { trackStep, trackLandingPage, trackConversion, isInitialized } = useFunnelTracking('ecommerce_funnel');
  const [currentStep, setCurrentStep] = useState(1);

  // Track landing page on mount
  React.useEffect(() => {
    if (isInitialized) {
      trackLandingPage({ 
        referrer: document.referrer,
        utm_source: new URLSearchParams(window.location.search).get('utm_source')
      });
    }
  }, [isInitialized, trackLandingPage]);

  const handleProductView = async (productId: string) => {
    if (isInitialized) {
      await trackStep(2, 'product_viewed', { 
        product_id: productId,
        category: 'electronics'
      });
      setCurrentStep(2);
    }
  };

  const handleAddToCart = async (productId: string, price: number) => {
    if (isInitialized) {
      await trackStep(3, 'added_to_cart', { 
        product_id: productId,
        price,
        currency: 'USD'
      });
      setCurrentStep(3);
    }
  };

  const handleCheckoutStart = async () => {
    if (isInitialized) {
      await trackStep(4, 'checkout_started', { 
        cart_value: 99.99,
        items_count: 2
      });
      setCurrentStep(4);
    }
  };

  const handlePurchase = async (orderId: string, total: number) => {
    if (isInitialized) {
      await trackConversion({ 
        order_id: orderId,
        total,
        currency: 'USD',
        payment_method: 'credit_card'
      });
      setCurrentStep(5);
    }
  };

  return (
    <div>
      <h2>E-commerce Funnel - Step {currentStep}</h2>
      
      {currentStep === 1 && (
        <div>
          <h3>Product Catalog</h3>
          <div>
            <button onClick={() => handleProductView('prod_123')}>
              View Product 1 ($49.99)
            </button>
            <button onClick={() => handleProductView('prod_456')}>
              View Product 2 ($49.99)
            </button>
          </div>
        </div>
      )}

      {currentStep === 2 && (
        <div>
          <h3>Product Detail</h3>
          <p>Product information here...</p>
          <button onClick={() => handleAddToCart('prod_123', 49.99)}>
            Add to Cart
          </button>
          <button onClick={() => handleAddToCart('prod_456', 49.99)}>
            Add to Cart
          </button>
        </div>
      )}

      {currentStep === 3 && (
        <div>
          <h3>Shopping Cart</h3>
          <p>Cart total: $99.98</p>
          <button onClick={handleCheckoutStart}>
            Proceed to Checkout
          </button>
        </div>
      )}

      {currentStep === 4 && (
        <div>
          <h3>Checkout</h3>
          <p>Payment form here...</p>
          <button onClick={() => handlePurchase('order_789', 99.98)}>
            Complete Purchase
          </button>
        </div>
      )}

      {currentStep === 5 && (
        <div>
          <h3>Thank You!</h3>
          <p>Purchase completed successfully!</p>
        </div>
      )}

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f0f0f0' }}>
        <p><strong>Debug Info:</strong></p>
        <p>SDK Ready: {isInitialized ? 'Yes' : 'No'}</p>
        <p>Current Step: {currentStep}</p>
      </div>
    </div>
  );
}

// Example component for a different funnel type
function LeadGenerationFunnel() {
  const { trackStep, trackLandingPage, trackConversion, isInitialized } = useFunnelTracking('lead_gen_funnel');

  React.useEffect(() => {
    if (isInitialized) {
      trackLandingPage({ 
        campaign: 'summer_2024',
        source: 'google_ads'
      });
    }
  }, [isInitialized, trackLandingPage]);

  const handleDownloadGuide = async () => {
    if (isInitialized) {
      await trackStep(2, 'guide_downloaded', { 
        guide_type: 'ultimate_guide',
        format: 'pdf'
      });
    }
  };

  const handleWebinarSignup = async () => {
    if (isInitialized) {
      await trackStep(3, 'webinar_registered', { 
        webinar_date: '2024-06-15',
        topic: 'advanced_techniques'
      });
    }
  };

  const handleDemoRequest = async () => {
    if (isInitialized) {
      await trackConversion({ 
        demo_type: 'full_demo',
        company_size: '50-200',
        industry: 'technology'
      });
    }
  };

  return (
    <div>
      <h2>Lead Generation Funnel</h2>
      
      <div>
        <h3>Step 1: Download Free Guide</h3>
        <button onClick={handleDownloadGuide}>
          Download Ultimate Guide
        </button>
      </div>

      <div>
        <h3>Step 2: Register for Webinar</h3>
        <button onClick={handleWebinarSignup}>
          Register for Free Webinar
        </button>
      </div>

      <div>
        <h3>Step 3: Request Demo</h3>
        <button onClick={handleDemoRequest}>
          Schedule Demo
        </button>
      </div>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f0f0f0' }}>
        <p><strong>Debug Info:</strong></p>
        <p>SDK Ready: {isInitialized ? 'Yes' : 'No'}</p>
      </div>
    </div>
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
        <h1>Funnel Tracking Examples</h1>
        
        <div style={{ marginBottom: '40px' }}>
          <h2>E-commerce Funnel</h2>
          <EcommerceFunnel />
        </div>

        <div style={{ marginBottom: '40px' }}>
          <h2>Lead Generation Funnel</h2>
          <LeadGenerationFunnel />
        </div>
      </div>
    </FnelProvider>
  );
}

export default App;
