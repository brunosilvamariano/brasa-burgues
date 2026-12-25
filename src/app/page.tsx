import { CartProvider } from '@/features/cart/CartProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/sections/Hero';
import { MenuSection } from '@/features/menu/MenuSection';
import { BurgerBuilder } from '@/features/burger-builder/components/BurgerBuilder';
import { About } from '@/sections/About';
import { Faq } from '@/sections/Faq';
import { CartDrawer } from '@/features/cart/CartDrawer';
import { CartFeedback } from '@/features/cart/CartFeedback';
export default function Home() {
  return (
    <CartProvider>
      <Header />
      <main id="conteudo">
        <Hero />
        <MenuSection />
        <BurgerBuilder />
        <About />
        <Faq />
      </main>
      <Footer />
      <CartDrawer />
      <CartFeedback />
    </CartProvider>
  );
}
