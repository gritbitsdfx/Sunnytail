import { useMemo, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { BestSellersSection } from './components/BestSellersSection';
import { Footer } from './components/Footer';
import { GroomingModal } from './components/GroomingModal';
import { GroomingSection } from './components/GroomingSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OurStorySection } from './components/OurStorySection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ReviewsSection } from './components/ReviewsSection';
import { SearchModal } from './components/SearchModal';
import { StarterBundlesSection } from './components/StarterBundlesSection';
import { BEST_SELLER_PRODUCTS, EXTENDED_PRODUCTS, STARTER_BUNDLES } from './data/storeData';
import { CartItem, GroomingReservation, GroomingService, PetFilter, StoreProduct } from './types/store';

export default function App() {
  const [petFilter, setPetFilter] = useState<PetFilter>('all');
  const [showAllGoods, setShowAllGoods] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<StoreProduct | null>(null);
  const [isGroomingOpen, setIsGroomingOpen] = useState(false);
  const [selectedGroomingService, setSelectedGroomingService] = useState<GroomingService | null>(
    null
  );
  const [confirmedReservation, setConfirmedReservation] = useState<GroomingReservation | null>(
    null
  );

  const allCatalogProducts = useMemo(
    () => [...STARTER_BUNDLES, ...BEST_SELLER_PRODUCTS, ...EXTENDED_PRODUCTS],
    []
  );

  const totalBagCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleAddToBag = (product: StoreProduct, variant?: string, quantity = 1) => {
    const resolvedVariant = variant ?? product.variants[0] ?? 'Standard';
    const cartKey = `${product.id}::${resolvedVariant}`;

    setCartItems((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { cartKey, product, variant: resolvedVariant, quantity }];
    });
  };

  const handleUpdateQuantity = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleOpenGrooming = (service?: GroomingService) => {
    setSelectedGroomingService(service ?? null);
    setIsGroomingOpen(true);
  };

  const handleFilterAndScroll = (filter: PetFilter, sectionId: string) => {
    setPetFilter(filter);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        bagCount={totalBagCount}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <main className="flex-1">
        <HeroSection onBookGrooming={() => handleOpenGrooming()} />

        <StarterBundlesSection
          bundles={STARTER_BUNDLES}
          petFilter={petFilter}
          onChangeFilter={setPetFilter}
          onSelectBundle={setSelectedProduct}
        />

        <BestSellersSection
          products={BEST_SELLER_PRODUCTS}
          extendedProducts={EXTENDED_PRODUCTS}
          petFilter={petFilter}
          showAllGoods={showAllGoods}
          onToggleShowAll={() => setShowAllGoods((prev) => !prev)}
          onAddToBag={(product, variant) => handleAddToBag(product, variant, 1)}
          onSelectProduct={setSelectedProduct}
        />

        <GroomingSection
          onReserveSlot={handleOpenGrooming}
          confirmedReservation={confirmedReservation}
        />

        <OurStorySection />

        <ReviewsSection />
      </main>

      <Footer
        onFilterAndScroll={handleFilterAndScroll}
        onSelectGroomingService={(service) => handleOpenGrooming(service)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        products={allCatalogProducts}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={setSelectedProduct}
        onAddToBag={(product, variant) => handleAddToBag(product, variant, 1)}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        isOpen={isBagOpen}
        items={cartItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setCartItems([])}
      />

      <GroomingModal
        isOpen={isGroomingOpen}
        initialService={selectedGroomingService}
        onClose={() => setIsGroomingOpen(false)}
        onConfirmReservation={setConfirmedReservation}
      />
    </div>
  );
}
