import { FnelProvider, useFnel, useFunnelTracking } from '@fnel/react';
import React from 'react';

// Next.js specific: Environment variable usage
const FNEL_API_TOKEN = process.env.NEXT_PUBLIC_FNEL_TOKEN || 'your-api-token-here';

// Example component for Next.js pages
function HomePage() {
  const { track, isInitialized, userId } = useFnel();

  React.useEffect(() => {
    if (isInitialized) {
      // Track page view with Next.js router info
      track({
        name: 'homepage_viewed',
        step: 1,
        funnel: 'nextjs_funnel',
        page: '/',
        timestamp: new Date().toISOString()
      });
    }
  }, [isInitialized, track]);

  return (
    <div>
      <h1>Welcome to Next.js + fnel</h1>
      <p>User ID: {userId || 'Loading...'}</p>
      <p>Status: {isInitialized ? 'Ready' : 'Initializing...'}</p>
    </div>
  );
}

// Example component for product pages
function ProductPage({ productId, productName }: { productId: string; productName: string }) {
  const { trackStep, isInitialized } = useFunnelTracking('product_funnel');

  React.useEffect(() => {
    if (isInitialized) {
      trackStep(2, 'product_page_viewed', {
        product_id: productId,
        product_name: productName,
        page: `/products/${productId}`
      });
    }
  }, [isInitialized, trackStep, productId, productName]);

  const handleAddToCart = async () => {
    if (isInitialized) {
      await trackStep(3, 'product_added_to_cart', {
        product_id: productId,
        product_name: productName,
        price: 99.99
      });
    }
  };

  return (
    <div>
      <h2>{productName}</h2>
      <p>Product ID: {productId}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
}

// Example component for checkout flow
function CheckoutPage() {
  const { trackStep, trackConversion, isInitialized } = useFunnelTracking('checkout_funnel');

  React.useEffect(() => {
    if (isInitialized) {
      trackStep(4, 'checkout_started', {
        page: '/checkout',
        cart_total: 199.98
      });
    }
  }, [isInitialized, trackStep]);

  const handlePurchaseComplete = async () => {
    if (isInitialized) {
      await trackConversion({
        order_id: `order_${Date.now()}`,
        total: 199.98,
        currency: 'USD',
        payment_method: 'credit_card',
        items_count: 2
      });
    }
  };

  return (
    <div>
      <h2>Checkout</h2>
      <p>Complete your purchase</p>
      <button onClick={handlePurchaseComplete}>Complete Purchase</button>
    </div>
  );
}

// Example of using with Next.js dynamic imports
const DynamicComponent = React.lazy(() => import('./DynamicComponent'));

// Main app component for Next.js
function NextJSApp() {
  const [currentPage, setCurrentPage] = React.useState('home');
  const [selectedProduct, setSelectedProduct] = React.useState<{ id: string; name: string } | null>(null);

  const handleNavigation = (page: string) => {
    setCurrentPage(page);
  };

  const handleProductSelect = (productId: string, productName: string) => {
    setSelectedProduct({ id: productId, name: productName });
    setCurrentPage('product');
  };

  return (
    <FnelProvider 
      apiToken={FNEL_API_TOKEN}
      onInit={(result) => {
        console.log('fnel initialized in Next.js:', result);
        // You can also send this to your analytics service
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'fnel_initialized', {
            user_id: result.userId
          });
        }
      }}
      onError={(error) => {
        console.error('fnel error in Next.js:', error);
        // You can send errors to your error tracking service
        if (typeof window !== 'undefined' && window.Sentry) {
          window.Sentry.captureException(error);
        }
      }}
    >
      <div>
        <nav>
          <button onClick={() => handleNavigation('home')}>Home</button>
          <button onClick={() => handleNavigation('products')}>Products</button>
          <button onClick={() => handleNavigation('checkout')}>Checkout</button>
        </nav>

        <main>
          {currentPage === 'home' && <HomePage />}
          
          {currentPage === 'products' && (
            <div>
              <h2>Products</h2>
              <div>
                <button onClick={() => handleProductSelect('prod_1', 'Product 1')}>
                  Product 1
                </button>
                <button onClick={() => handleProductSelect('prod_2', 'Product 2')}>
                  Product 2
                </button>
              </div>
            </div>
          )}
          
          {currentPage === 'product' && selectedProduct && (
            <ProductPage 
              productId={selectedProduct.id} 
              productName={selectedProduct.name} 
            />
          )}
          
          {currentPage === 'checkout' && <CheckoutPage />}
        </main>

        {/* Example of lazy loading with fnel tracking */}
        <React.Suspense fallback={<div>Loading...</div>}>
          <DynamicComponent />
        </React.Suspense>
      </div>
    </FnelProvider>
  );
}

// Example of a dynamic component that also uses fnel
function DynamicComponent() {
  const { track, isInitialized } = useFnel();

  React.useEffect(() => {
    if (isInitialized) {
      track({
        name: 'dynamic_component_loaded',
        step: 1,
        funnel: 'dynamic_funnel'
      });
    }
  }, [isInitialized, track]);

  return (
    <div>
      <h3>Dynamically Loaded Component</h3>
      <p>This component was loaded dynamically and tracks its own events!</p>
    </div>
  );
}

// Example of using with Next.js middleware or API routes
export async function getServerSideProps() {
  // You can initialize fnel here if needed for server-side tracking
  // Note: The React SDK is client-side only, but you can make direct API calls
  
  return {
    props: {
      // Your props here
    }
  };
}

export default NextJSApp;
