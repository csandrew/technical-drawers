// src/pages/Home.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fetchFeaturedProducts, fetchAllProducts } from '../data/products';
import ProductCard from '../components/ProductCard';
import { heroCampaigns } from '../data/heroCampaigns';

const WHATSAPP_NUMBER = '254795011225';
const PHONE_DISPLAY = '+254 795 011 225';
const PHONE_LINK = 'tel:+254795011225';
const EMAIL = 'drawerstechnical@gmail.com';
const STORE_LINE = 'Haile Selassie Ave, T.U.K - Shop 10, Nairobi.';

const TABS = [
    { id: 'calculators', label: 'Calculators', category: 'Scientific Calculators' },
    { id: 'drawing', label: 'Drawing Tools', category: 'Engineering Drawing Equipment' },
    { id: 'safety', label: 'Safety Gear', category: 'Safety Equipment' },
];

const CONTAINER = 'mx-auto max-w-site px-4 sm:px-6 md:px-8 lg:px-10';

const whatsappLink = (text) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const ProductSkeleton = ({
    count = 6,
    cols = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6',
}) => (
    <div className={`grid gap-2 md:gap-4 ${cols}`} aria-hidden="true">
        {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="animate-pulse rounded border border-gray-100 bg-white p-2">
                <div className="aspect-square rounded bg-gray-200" />
                <div className="mt-2 h-3 w-3/4 rounded bg-gray-200" />
                <div className="mt-2 h-3 w-1/3 rounded bg-gray-200" />
            </div>
        ))}
    </div>
);


const ProductGrid = ({
    products,
    cols = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6',
}) => (
    <div className={`grid gap-2 md:gap-4 ${cols}`}>
        {products.map((product) => (
            <ProductCard key={product._id} product={product} />
        ))}
    </div>
);

const SectionHeader = ({ title, to = '/products', children }) => (
    <div className="mb-3 flex flex-wrap items-end justify-between gap-2 border-b border-gray-200 md:mb-4">
        <div className="flex flex-wrap items-end gap-x-6">
            <h2 className="-mb-px border-b-2 border-secondary pb-2 text-base font-bold text-primary md:text-lg">
                {title}
            </h2>
            {children}
        </div>
        <Link to={to} className="pb-2 text-xs font-semibold text-secondary hover:underline md:text-sm">
            View all
        </Link>
    </div>
);

const CategoryNav = () => (
    <nav aria-label="Shop by category" className="border-b border-gray-200 bg-secondary py-2 md:py-3">
        <div className={`${CONTAINER} flex items-center gap-1 overflow-x-auto text-sm font-bold text-white md:gap-2`}>
            {TABS.map((tab) => (
                <Link
                    key={tab.id}
                    to={`/products?category=${encodeURIComponent(tab.category)}`}
                    className="shrink-0 px-3 py-3 transition hover:text-primary md:px-4 md:py-4"
                >
                    {tab.label}
                </Link>
            ))}
            <a
                href={whatsappLink('Hello Technical Drawers, I would like a quote for a bulk order. Here is my list:')}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto shrink-0 whitespace-nowrap border-l border-white py-3 pl-4 pr-3 text-white transition hover:text-primary md:hidden"
            >
                Get a quote
            </a>
            <a href={PHONE_LINK} className="ml-auto hidden shrink-0 px-3 py-3 text-white md:block">
                {PHONE_DISPLAY}
            </a>
        </div>
    </nav>
);


// ===== TECHNICAL DRAWERS INTERACTIVE HERO =====
const MarketplaceHero = () => {
    const [darkMode] = useState(false);

    const campaignItems = heroCampaigns.filter((item) => item?.image && item?.link);

    const heroTheme = darkMode
        ? 'bg-slate-900 text-white'
        : 'bg-slate-100 text-[#142033]';

    return (
        <section id="home-hero" className={`relative isolate overflow-hidden transition-colors duration-500 ${heroTheme}`}>
            <div className="pointer-events-none absolute -right-28 -top-32 h-[440px] w-[440px] rounded-full bg-violet-400/20 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-40 left-1/4 h-[360px] w-[360px] rounded-full bg-orange-400/15 blur-[100px]" />

            <div className={`${CONTAINER} relative z-10 py-10 sm:py-14 lg:py-20`}>
                <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -28 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.65, ease: 'easeOut' }}
                        className="relative z-10"
                    >
                        <h1 className="max-w-2xl text-[2.65rem] font-black leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[4.35rem]">
                            Technical Drawing for <span className="block text-secondary">STEM &amp; Engineering</span> students.
                        </h1>

                        <p className={`mt-6 max-w-xl text-base leading-relaxed sm:text-lg ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>
                            Discover scientific calculators, engineering drawing equipment,
                            safety gear and essential supplies for students and technical professionals.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                            <Link
                                to="/products"
                                className="group inline-flex items-center gap-3 rounded-md bg-secondary px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-primary hover:shadow-orange-500/30 sm:text-base"
                            >
                                Explore products
                                <span className="transition-transform group-hover:translate-x-1" aria-hidden="true"></span>
                            </Link>
                            <a
                                href={whatsappLink('Hello Technical Drawers, I would like help choosing the right technical equipment.')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center gap-2 rounded-md border px-5 py-3.5 text-sm font-bold transition hover:border-secondary hover:text-secondary ${darkMode ? 'border-gray-600 text-gray-100' : 'border-gray-300 text-slate-700'}`}
                            >
                                Talk to our team <span aria-hidden="true"></span>
                            </a>
                        </div>
                    </motion.div>

                    <div className="relative mx-auto h-[390px] w-full max-w-[570px] sm:h-[500px]">
                        <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-orange-300/40 via-violet-300/30 to-sky-300/40 blur-3xl" />
                        <div className={`absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border ${darkMode ? 'border-white/10' : 'border-orange-300/50'} sm:h-[390px] sm:w-[390px]`} />

                        {campaignItems.length > 0 ? campaignItems.map((item, index) => {
                            const placements = [
                                'left-[5%] top-[4%] rotate-[-5deg]',
                                'right-[5%] top-[3%] rotate-[5deg]',
                                'left-[4%] bottom-[3%] rotate-[4deg]',
                                'right-[4%] bottom-[3%] rotate-[-4deg]',
                            ];
                            return (
                                <motion.div
                                    key={item.id || `${item.image}-${index}`}
                                    initial={{ opacity: 0, y: 22, scale: 0.96 }}
                                    animate={{ opacity: 1, y: [0, -8, 0], scale: 1 }}
                                    transition={{
                                        opacity: { delay: 0.15 + index * 0.12, duration: 0.5 },
                                        y: { duration: 4 + index * 0.6, repeat: Infinity, ease: 'easeInOut' },
                                    }}
                                    whileHover={{ scale: 1.04, rotate: 0, zIndex: 30 }}
                                    className={`absolute ${placements[index]} z-10 w-[43%] overflow-hidden rounded-2xl border p-1.5 shadow-2xl sm:rounded-3xl sm:p-2 ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-white/80 bg-white'}`}
                                >
                                    <Link to={item.link} aria-label={item.alt} className="block overflow-hidden rounded-xl sm:rounded-2xl">
                                        <img
                                            src={item.image}
                                            alt={item.alt}
                                            loading={index === 0 ? 'eager' : 'lazy'}
                                            className="h-32 w-full object-cover transition duration-500 hover:scale-105 sm:h-44"
                                        />
                                    </Link>
                                    <div className="flex items-center justify-between gap-2 px-2 py-2">
                                        <span className={`line-clamp-2 text-[10px] font-bold sm:text-xs ${darkMode ? 'text-gray-100' : 'text-slate-800'}`}>
                                            {item.alt || 'Technical equipment'}
                                        </span>
                                        <span className="shrink-0 text-sm text-secondary" aria-hidden="true"></span>
                                    </div>
                                </motion.div>
                            );
                        }) : (
                            <div className="absolute inset-8 flex items-center justify-center rounded-3xl border border-dashed border-orange-300 bg-orange-50/60 p-8 text-center text-sm font-semibold text-slate-600">
                                Explore our range of technical and engineering essentials.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};


const BestSellersSection = ({
    loading,
    filteredProducts,
    allProducts,
    activeCategory,
    activeTab,
    setActiveTab,
}) => {
    const handleTabKeyNavigation = (event) => {
        const currentIndex = TABS.findIndex((tab) => tab.id === activeTab);

        if (event.key === 'ArrowRight') {
            const nextTab = TABS[(currentIndex + 1) % TABS.length];
            setActiveTab(nextTab.id);
            document.getElementById(`tab-${nextTab.id}`)?.focus();
        }

        if (event.key === 'ArrowLeft') {
            const prevTab = TABS[(currentIndex - 1 + TABS.length) % TABS.length];
            setActiveTab(prevTab.id);
            document.getElementById(`tab-${prevTab.id}`)?.focus();
        }
    };

    return (
        <section className="bg-white py-5 md:py-8">
            <div className={CONTAINER}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3 md:mb-6">
                    <h2 className="border-b-2 border-secondary pb-2 text-base font-bold text-primary md:text-lg">
                        Best Sellers
                    </h2>
                    <div className="flex gap-3 md:gap-6" role="tablist" aria-label="Best sellers categories">
                        {TABS.map((tab) => (
                            <button
                                key={tab.id}
                                id={`tab-${tab.id}`}
                                role="tab"
                                aria-selected={activeTab === tab.id}
                                aria-controls="bestsellers-panel"
                                tabIndex={activeTab === tab.id ? 0 : -1}
                                onClick={() => setActiveTab(tab.id)}
                                onKeyDown={handleTabKeyNavigation}
                                className={`pb-2 text-xs font-semibold transition md:text-sm ${activeTab === tab.id
                                    ? 'border-b-2 border-secondary text-secondary'
                                    : 'border-b-2 border-transparent text-gray-500 hover:text-primary'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div id="bestsellers-panel" role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
                    {loading ? (
                        <ProductSkeleton count={6} cols="grid-cols-2 md:grid-cols-3" />
                    ) : filteredProducts.length ? (
                        <ProductGrid products={filteredProducts} cols="grid-cols-2 md:grid-cols-3" />
                    ) : allProducts.length === 0 ? (
                        <div className="py-8 text-center">
                            <p className="text-sm text-gray-500">Products are being restocked. Check back soon.</p>
                        </div>
                    ) : (
                        <div className="py-8 text-center">
                            <p className="text-sm text-gray-500">
                                No {activeCategory?.toLowerCase() || 'products'} in stock right now.
                            </p>
                            <a
                                href={whatsappLink(
                                    `Hello Technical Drawers, do you have any ${activeCategory || 'products'} in stock?`
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-3 inline-block rounded bg-primary px-5 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark"
                            >
                                Ask on WhatsApp
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

const QuoteBand = () => (
    <section className="border-y border-gray-200 bg-slate-100 py-5 md:py-6">
        <div className={`${CONTAINER} flex flex-col items-center gap-3 text-center md:flex-row md:justify-between md:text-left`}>
            <div>
                <h2 className="text-base font-bold text-primary md:text-xl">Send Your Equipment List</h2>
                <p className="mt-1 text-sm text-gray-600">
                    Buying for a class, school or department? Share your list on WhatsApp and we will reply with a quote.
                </p>
            </div>
            <a
                href={whatsappLink('Hello Technical Drawers, I would like a quote for a bulk order. Here is my list:')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full shrink-0 rounded bg-secondary px-6 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-primary-dark md:ml-auto md:w-auto"
            >
                Get a quote
            </a>
        </div>
    </section>
);

const FeaturedProductsSection = ({ loading, featuredProducts }) => (
    <section className="bg-white py-5 md:py-8">
        <div className={CONTAINER}>
            <SectionHeader title="Featured Products" />
            {loading ? (
                <ProductSkeleton count={8} cols="grid-cols-2 md:grid-cols-3 lg:grid-cols-4" />
            ) : (
                <ProductGrid
                    products={featuredProducts.slice(0, 12)}
                    cols="grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                />
            )}
        </div>
    </section>
);

const BrandRow = ({ brands }) => {
    if (!brands.length) return null;

    return (
        <section className="border-t border-gray-200 bg-white py-5" aria-label="Shop by brand">
            <div className={CONTAINER}>
                <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
                    {brands.map((brand) => (
                        <Link
                            key={brand}
                            to={`/products?search=${encodeURIComponent(brand)}`}
                            className="rounded border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-secondary hover:text-secondary"
                        >
                            {brand}
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

const HelpRow = () => (
    <section className="border-t border-gray-200 bg-gray-50 py-5 md:py-8" aria-label="Contact us">
        <div className={`${CONTAINER} grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4`}>
            <a href={PHONE_LINK} className="rounded border border-gray-200 bg-white p-4 transition hover:border-secondary">
                <h3 className="text-sm font-bold text-primary">Have a question?</h3>
                <p className="mt-1 text-sm text-gray-600">Call {PHONE_DISPLAY}</p>
            </a>
            <a
                href={whatsappLink('Hello Technical Drawers, I need help with an order.')}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-gray-200 bg-white p-4 transition hover:border-secondary"
            >
                <h3 className="text-sm font-bold text-primary">Need help ordering?</h3>
                <p className="mt-1 text-sm text-gray-600">Chat with us on WhatsApp</p>
            </a>
            <a href={`mailto:${EMAIL}`} className="rounded border border-gray-200 bg-white p-4 transition hover:border-secondary">
                <h3 className="text-sm font-bold text-primary">Write to us</h3>
                <p className="mt-1 break-all text-sm text-gray-600">{EMAIL}</p>
            </a>
            <div className="rounded border border-gray-200 bg-white p-4">
                <h3 className="text-sm font-bold text-primary">Visit our store</h3>
                <p className="mt-1 text-sm text-gray-600">{STORE_LINE}</p>
            </div>
        </div>
    </section>
);

const Home = () => {
    const [allProducts, setAllProducts] = useState([]);
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('calculators');

    useEffect(() => {
        const load = async () => {
            try {
                const [all, featured] = await Promise.all([
                    fetchAllProducts(),
                    fetchFeaturedProducts(),
                ]);
                setAllProducts(all);
                setFeaturedProducts(featured);
            } catch (error) {
                console.error('Error loading products:', error);
            } finally {
                setLoading(false);
            }
        };

        load();
    }, []);

    const activeCategory = TABS.find((tab) => tab.id === activeTab)?.category;
    const filteredProducts = useMemo(
        () =>
            activeCategory
                ? allProducts.filter((product) => product.category === activeCategory)
                : allProducts,
        [allProducts, activeCategory]
    );

    const brands = useMemo(
        () => [...new Set(allProducts.map((product) => product.brand).filter(Boolean))].slice(0, 14),
        [allProducts]
    );

    return (
        <>
            <Helmet>
                <title>Technical Drawers | Essential Engineering Equipment for STEM Students & Professionals</title>
                <meta
                    name="description"
                    content="Buy engineering drawing sets, scientific calculators, safety boots, and lab equipment in Nairobi. Trusted by STEM students at Technical University of Kenya. Quality tools at student-friendly prices."
                />
                <link rel="canonical" href="https://technicaldrawers.co.ke/" />
                <meta
                    property="og:title"
                    content="Technical Drawers | Essential Engineering & STEM Equipment for Students, Schools & Institutions in Kenya"
                />
                <meta
                    property="og:description"
                    content="Buy technical drawing sets, scientific calculators, and safety equipment for STEM students in Nairobi. Located near Technical University of Kenya."
                />
                <meta property="og:url" content="https://technicaldrawers.co.ke/" />
                <meta
                    name="twitter:title"
                    content="Technical Drawers | Essential Engineering & STEM Equipment for Students, Schools & Institutions in Kenya"
                />
                <meta
                    name="twitter:description"
                    content="Buy technical drawing sets, scientific calculators, and safety equipment for STEM students in Nairobi."
                />
            </Helmet>

            <CategoryNav />
            <MarketplaceHero />
            <BestSellersSection
                loading={loading}
                filteredProducts={filteredProducts}
                allProducts={allProducts}
                activeCategory={activeCategory}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
            />
            <QuoteBand />
            <FeaturedProductsSection loading={loading} featuredProducts={featuredProducts} />
            <BrandRow brands={brands} />
            <HelpRow />
        </>
    );
};

export default Home;