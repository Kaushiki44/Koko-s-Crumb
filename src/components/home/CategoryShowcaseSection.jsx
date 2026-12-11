import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HOME_CATEGORY_TABS } from '../../data/menuData';
import { formatINR } from '../../utils/formatCurrency';

export function CategoryShowcaseSection() {
  const [activeTabId, setActiveTabId] = useState('coffee');
  const activePanel =
    HOME_CATEGORY_TABS.find((t) => t.id === activeTabId) || HOME_CATEGORY_TABS[0];

  return (
    <section id="menu" className="py-section bg-surface-container border-y border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-label text-label-md uppercase tracking-widest text-secondary block mb-gutter-xs">
              Daily Counter
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
              Explore Our Menu
            </h2>
          </div>

          <div role="tablist" aria-label="Menu categories" className="flex flex-wrap items-center gap-gutter-sm">
            {HOME_CATEGORY_TABS.map((tab) => {
              const isSelected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTabId(tab.id)}
                  className={
                    isSelected
                      ? 'px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change'
                      : 'px-gutter-md py-gutter-xs rounded-full bg-surface-container-low text-on-surface border border-outline-variant hover:border-secondary font-label text-label-lg transition-colors duration-state-change'
                  }
                >
                  {tab.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center bg-surface-container-low rounded-lg border border-outline-variant p-gutter-lg"
        >
          <div className="lg:col-span-6">
            <img
              src={activePanel.image}
              alt={activePanel.imageAlt}
              className="w-full aspect-[4/3] object-cover rounded-md"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div>
              <span className="font-script text-script-lg text-secondary">
                {activePanel.scriptNote}
              </span>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
                {activePanel.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs max-w-prose">
                {activePanel.description}
              </p>
            </div>

            <ul className="divide-y divide-outline-variant border-y border-outline-variant">
              {activePanel.items.map((row) => (
                <li key={row.slug}>
                  <Link
                    to={`/product/${row.slug}`}
                    className="py-gutter-sm flex items-center justify-between gap-gutter-md group"
                  >
                    <div>
                      <span className="font-title text-title-md text-on-surface group-hover:text-secondary transition-colors block">
                        {row.name}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {row.subtitle}
                      </span>
                    </div>
                    <span className="font-title text-title-lg text-on-surface tabular-nums shrink-0">
                      {formatINR(row.price)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
