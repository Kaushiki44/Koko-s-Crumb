import React from 'react';
import { Search } from 'lucide-react';
import { DIETARY_FILTERS, MENU_CATEGORIES } from '../../data/menuData';

export function MenuFilterBar({
  activeCategory,
  onCategoryChange,
  activeDiets,
  onToggleDiet,
  searchQuery,
  onSearchChange,
  priceFilter,
  onPriceChange,
  sortBy,
  onSortChange,
  visibleCount,
  totalCount,
}) {
  return (
    <div className="flex flex-col gap-gutter-md">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
        <div>
          <span className="font-label text-label-md uppercase tracking-widest text-secondary block mb-gutter-xs">
            Full Bakehouse Catalog
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
            Browse Every Treat
          </h2>
        </div>
        <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
          Showing {visibleCount} of {totalCount} items
        </p>
      </div>

      {/* Category Pills (Wrap on Desktop, Horizontal Rail on Mobile) */}
      <div
        role="tablist"
        aria-label="Menu categories"
        className="flex items-center gap-gutter-xs overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible"
      >
        {MENU_CATEGORIES.map((cat) => {
          const active = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onCategoryChange(cat.id)}
              className={`shrink-0 px-gutter-md py-gutter-xs rounded-full font-label text-label-sm sm:text-label-md transition-colors ${
                active
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low border border-outline-variant text-on-surface hover:border-secondary'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Search, Dietary Chips, Price Range & Sort Bar */}
      <div className="bg-surface-container-low rounded-md border border-outline-variant p-gutter-md flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
        <div className="relative flex-1 max-w-sm">
          <Search
            className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none"
            aria-hidden="true"
          />
          <label className="sr-only text-on-surface" htmlFor="menu-search">
            Search menu
          </label>
          <input
            id="menu-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search lattes, pastries, gift boxes..."
            className="w-full pl-10 pr-gutter-md py-gutter-xs rounded-full bg-surface border border-outline-variant text-on-surface placeholder:text-on-surface-variant font-body text-body-sm focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-gutter-xs" aria-label="Dietary filters">
          <span className="font-label text-label-sm uppercase text-on-surface-variant mr-1">
            Dietary:
          </span>
          {DIETARY_FILTERS.map((diet) => {
            const active = activeDiets.includes(diet.id);
            return (
              <button
                key={diet.id}
                type="button"
                aria-pressed={active}
                onClick={() => onToggleDiet(diet.id)}
                className={`px-gutter-md py-gutter-xs rounded-full border font-label text-label-sm transition-colors ${
                  active
                    ? 'bg-secondary text-on-secondary border-secondary'
                    : 'bg-surface border-outline-variant text-on-surface hover:border-secondary'
                }`}
              >
                {diet.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <label className="sr-only text-on-surface" htmlFor="price-filter">
            Price range
          </label>
          <select
            id="price-filter"
            value={priceFilter}
            onChange={(e) => onPriceChange(e.target.value)}
            className="px-gutter-md py-gutter-xs rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-sm focus:border-secondary focus:ring-1 focus:ring-secondary"
          >
            <option value="all">All Prices</option>
            <option value="under-250">Under ₹250</option>
            <option value="250-350">₹250 – ₹350</option>
            <option value="over-350">₹350+</option>
          </select>

          <label className="sr-only text-on-surface" htmlFor="sort-select">
            Sort by
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="px-gutter-md py-gutter-xs rounded-full bg-surface border border-outline-variant text-on-surface font-label text-label-sm focus:border-secondary focus:ring-1 focus:ring-secondary"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>
    </div>
  );
}
