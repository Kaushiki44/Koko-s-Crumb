import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCafe } from '../../context/CafeContext';
import { useCart } from '../../context/CartContext';
import { MENU_CATEGORIES } from '../../data/menuData';
import { TornPaperSheet } from '../../components/menu/TornPaperSheet';
import { MenuFilterBar } from '../../components/menu/MenuFilterBar';
import { ProductCard } from '../../components/menu/ProductCard';
import { CustomizationModal } from '../../components/menu/CustomizationModal';
import { EmptyFilterCupIllustration } from '../../components/illustrations/StitchIllustrations';

export function MenuPage() {
  const { category } = useParams();
  const { menuItems } = useCafe();
  const { itemCount, setIsDrawerOpen } = useCart();

  const [activeCategory, setActiveCategory] = useState(category || 'all');
  const [activeDiets, setActiveDiets] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [customizingProduct, setCustomizingProduct] = useState(null);

  const activeCategoryObj = MENU_CATEGORIES.find((c) => c.id === activeCategory);

  const toggleDiet = (dietId) => {
    setActiveDiets((prev) =>
      prev.includes(dietId) ? prev.filter((d) => d !== dietId) : [...prev, dietId]
    );
  };

  const resetAllFilters = () => {
    setActiveCategory('all');
    setActiveDiets([]);
    setSearchQuery('');
    setPriceFilter('all');
    setSortBy('featured');
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = menuItems.filter((item) => {
      const matchCat =
        activeCategory === 'all' || (item.categories || []).includes(activeCategory);
      const matchDiet = activeDiets.every((d) => (item.dietary || []).includes(d));
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (item.shortDesc || '').toLowerCase().includes(q);
      const matchPrice =
        priceFilter === 'all' ||
        (priceFilter === 'under-250' && item.price < 250) ||
        (priceFilter === '250-350' && item.price >= 250 && item.price <= 350) ||
        (priceFilter === 'over-350' && item.price > 350);

      return matchCat && matchDiet && matchSearch && matchPrice;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return (a.featuredOrder || 0) - (b.featuredOrder || 0);
    });
  }, [menuItems, activeCategory, activeDiets, searchQuery, priceFilter, sortBy]);

  return (
    <div className={itemCount > 0 ? 'pb-16 sm:pb-0' : ''}>
      <TornPaperSheet
        title={
          category && activeCategoryObj && category !== 'all'
            ? activeCategoryObj.label
            : 'Our Winter Menu'
        }
      />

      <section className="py-section bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
          <MenuFilterBar
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            activeDiets={activeDiets}
            onToggleDiet={toggleDiet}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            priceFilter={priceFilter}
            onPriceChange={setPriceFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            visibleCount={filteredItems.length}
            totalCount={menuItems.length}
          />

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md sm:gap-gutter-lg items-stretch">
              {filteredItems.map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  onCustomize={(prod) => setCustomizingProduct(prod)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-surface-container-low rounded-lg border border-outline-variant p-gutter-xl text-center max-w-lg mx-auto flex flex-col items-center gap-gutter-md">
              <EmptyFilterCupIllustration />
              <h3 className="font-headline text-headline-md text-on-surface">
                No treats match those filters
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Try clearing a dietary tag or switching back to all categories to see everything fresh from the oven.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-gutter-lg py-gutter-xs rounded-full bg-primary text-on-primary hover:bg-secondary font-label text-label-md transition-colors"
              >
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Sticky Mobile Bottom Bag Bar (Stitch Menu Mobile reference) */}
      {itemCount > 0 && (
        <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-secondary text-on-secondary px-gutter-md py-gutter-sm border-t border-outline-variant flex items-center justify-between">
          <div>
            <span className="font-title text-title-md block tabular-nums">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} in bag
            </span>
            <span className="font-body text-body-sm text-blush-pink">Ready in 12 mins</span>
          </div>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="px-gutter-lg py-gutter-xs rounded-full bg-surface-container-low text-on-surface font-label text-label-md"
          >
            View Bag
          </button>
        </div>
      )}

      <CustomizationModal
        product={customizingProduct}
        onClose={() => setCustomizingProduct(null)}
      />
    </div>
  );
}
