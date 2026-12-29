import type { Metadata } from 'next';
import LangSwitcher from '../../components/lang-switcher';
import { getT } from '../../lib/i18n';
import { PRODUCTS, type ProductCatalogEntry } from '../../lib/products';

export const metadata: Metadata = {
  title: 'Products — DevProFlow Lumina',
  description:
    'A curated collection of products — spanning fintech, music, community, automotive, and more.',
};

type ProductStatus = ProductCatalogEntry['publicStatus'];
type Product = ProductCatalogEntry;

const statusColors: Record<ProductStatus, string> = {
  live: 'bg-[#10291f] border-[#1f4d38] text-[#3ad389]',
  pipeline: 'bg-[#2b2414] border-[#4c3a15] text-[#ffca16]',
  restricted: 'bg-[#1d2430] border-[#31445f] text-[#7aa7ff]',
  parked: 'bg-[#1a1d20] border-[#2d3238] text-[#a1a4a5]',
  offline: 'bg-[#2a1a1c] border-[#4a2a2f] text-[#ff7a7a]',
};

function ProductIcon({ path, className }: { path: string; className: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  );
}

function ProductCard({ product, t }: { product: Product; t: import('../../lib/i18n').Dict }) {
  return (
    <div className="group rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6 transition-colors hover:border-[#3a3f44]">
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg border border-[#292d30] bg-black text-white">
            <ProductIcon path={product.icon} className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-[#6e727a] font-mono-label">{product.category}</div>
            <h3 className="text-base font-semibold text-white group-hover:text-iris transition-colors">
              {product.name}
            </h3>
          </div>
        </div>
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full font-mono-label border ${statusColors[product.publicStatus]}`}
        >
          {product.statusLabel}
        </span>
      </div>

      <p className="text-sm text-[#a1a4a5] mb-2">{product.tagline}</p>
      <p className="text-xs text-[#6e727a] leading-relaxed mb-5">{product.description}</p>

      <div className="mb-5">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#464a4d] mb-3">{t.productsPage.keyFeatures}</p>
        <ul className="space-y-1.5">
          {product.features.slice(0, 5).map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-[#a1a4a5]">
              <span className="mt-1 inline-block h-1 w-1 rounded-full bg-iris" />
              {feature}
            </li>
          ))}
          {product.features.length > 5 && (
            <li className="text-xs text-[#6e727a] pl-4">+{product.features.length - 5} {t.productsPage.more}</li>
          )}
        </ul>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {product.tech.map((t) => (
          <span
            key={t}
            className="text-[10px] px-2 py-0.5 rounded-full border border-[#292d30] text-[#a1a4a5]"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-end pt-3 border-t border-[#292d30] text-[11px] text-[#6e727a]">
        {product.url !== '#' && product.publicStatus !== 'restricted' && (
          <a
            href={product.url}
            target={product.url.startsWith('/') ? undefined : '_blank'}
            rel={product.url.startsWith('/') ? undefined : 'noopener noreferrer'}
            className="flex items-center gap-1 text-white"
          >
            {t.productsPage.visit}
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}

export default async function ProductsPage() {
  const { t } = await getT();
  const statusRank: Record<ProductStatus, number> = {
    live: 0,
    pipeline: 1,
    restricted: 2,
    parked: 3,
    offline: 4,
  };
  const sorted = [...PRODUCTS].sort(
    (a, b) => statusRank[a.publicStatus] - statusRank[b.publicStatus],
  );

  const totalProducts = PRODUCTS.length;
  const deployed = PRODUCTS.filter((p) => p.publicStatus === 'live').length;
  const categories = [...new Set(PRODUCTS.map((p) => p.category))];

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'DevProFlow Product Ecosystem',
    itemListElement: PRODUCTS
      .filter((p) => p.publicStatus === 'live' && p.url.startsWith('https://'))
      .map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.name,
        url: p.url,
      })),
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <div className="fixed inset-0 spotlight-halo opacity-20 pointer-events-none" />

      <nav className="z-10 border-b border-[#292d30] bg-black/80 backdrop-blur-xl sticky top-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <a
            href="/"
            className="text-sm font-semibold text-white hover:text-iris transition-colors"
          >
            ← DevProFlow
          </a>
          <div className="flex items-center gap-4 text-xs text-[#a1a4a5]">
            <a href="/" className="hover:text-white transition-colors">
              Home
            </a>
            <a href="/about" className="hover:text-white transition-colors">
              {t.nav.about}
            </a>
            <a href="/invest" className="hover:text-white transition-colors">
              {t.nav.invest}
            </a>
            <span className="text-white">{t.nav.products}</span>
            <LangSwitcher compact />
          </div>
        </div>
      </nav>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-12">
        <div className="text-center space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#292d30] bg-[#0a0a0c] text-xs text-[#a1a4a5]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-iris" />
            {t.productsPage.sub}
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif-display text-white">
            {t.productsPage.title}
          </h1>
          <p className="text-sm text-[#a1a4a5] max-w-2xl mx-auto">{t.about.aboutDesc}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-4">
              <div className="text-xs text-[#6e727a] font-mono-label uppercase tracking-wide">
                {t.productsPage.statProducts}
              </div>
              <div className="text-2xl font-semibold text-white">{totalProducts}</div>
            </div>
            <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-4">
              <div className="text-xs text-[#6e727a] font-mono-label uppercase tracking-wide">
                {t.productsPage.statReady}
              </div>
              <div className="text-2xl font-semibold text-[#3ad389]">{deployed}</div>
            </div>
            <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-4">
              <div className="text-xs text-[#6e727a] font-mono-label uppercase tracking-wide">
                {t.productsPage.statCategories}
              </div>
              <div className="text-2xl font-semibold text-white">{categories.length}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-up">
          {sorted.map((product) => (
            <ProductCard key={product.id} product={product} t={t} />
          ))}
        </div>

        <div className="text-center text-xs text-[#464a4d] pt-4">
          DevProFlow Lumina Ecosystem © 2026
        </div>
      </div>
    </main>
  );
}
