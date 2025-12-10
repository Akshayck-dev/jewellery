import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PromoBanner } from './components/PromoBanner';
import { CategoryBanner } from './components/CategoryBanner';
import { ProductGrid } from './components/ProductGrid';
import { WhyAurum } from './components/WhyAurum';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <CartProvider>
        <WishlistProvider>
          <Header />
          <Hero />
          <PromoBanner />
          <CategoryBanner />
          <ProductGrid />
          <WhyAurum />
          <Testimonials />
          <Footer />
        </WishlistProvider>
      </CartProvider>
    </div>
  );
}

export default App;