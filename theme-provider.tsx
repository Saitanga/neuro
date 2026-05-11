import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/home/hero';
import { FeaturedProducts } from '@/components/home/featured-products';
import { Categories } from '@/components/home/categories';
import { NewArrivals } from '@/components/home/new-arrivals';
import { Newsletter } from '@/components/home/newsletter';
import { CartDrawer } from '@/components/cart/cart-drawer';
import { Notifications } from '@/components/ui/notifications';

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Hero />
        <FeaturedProducts />
        <Categories />
        <NewArrivals />
        <Newsletter />
      </main>
      <Footer />
      <CartDrawer />
      <Notifications />
    </>
  );
}
