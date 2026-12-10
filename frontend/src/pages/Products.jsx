import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../data/products';
import ProductCard from '../components/ProductCard';

const SITE = 'https://technicaldrawers.co.ke';
const PER_PAGE = 12;

const CATEGORIES = [
    'All',
    'Scientific Calculators',
    'Engineering Drawing Equipment',
    'Measuring Instruments',
    'Hand Tools',
    'Electrical Tools',
    'Safety Equipment',
    'Stationery & Office Supplies',
    'Art & Drafting Supplies',
    'Textbooks & Reference',
];

const buildUrl = ({ category = 'All', search = '', page = 1 } = {}) => {
    const params = new URLSearchParams();
    if (category !== 'All') params.set('category', category);
    if (search) params.set('search', search);
    if (page > 1) params.set('page', String(page));
    const query = params.toString();
    return `/products${query ? `?${query}` : ''}`;
};

const SkeletonGrid = () => (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="animate-pulse rounded bg-white p-2">
                <div className="aspect-square rounded bg-gray-200" />
                <div className="mt-2 h-3 w-3/4 rounded bg-gray-200" />
                <div className="mt-2 h-3 w-1/3 rounded bg-gray-200" />
            </div>
        ))}
    </div>
);

const Products = () => {
    const [allProducts, setAllProducts] = useState([]);
    const [status, setStatus] = useState('loading');
    const [showAllCategories, setShowAllCategories] = useState(false);
    const [searchParams] = useSearchParams();

    const category = searchParams.get('category') || 'All';
    const search = searchParams.get('search') || '';
    const currentPage = Math.max(1, Number(searchParams.get('page')) || 1);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const data = await fetchProducts();
                if (!cancelled) {
                    setAllProducts(Array.isArray(data) ? data : []);
                    setStatus('ok');
                }
            } catch (error) {
                console.error('Error loading products:', error);
                if (!cancelled) setStatus('error');
            }
        })();
        return () => { cancelled = true; };
    }, []);

    const filtered = useMemo(() => {
        let products = allProducts;
        if (category !== 'All') {
            products = products.filter((product) => product.category === category);
        }
        if (search) {
            const query = search.toLowerCase();
            products = products.filter((product) =>
                String(product.name || '').toLowerCase().includes(query) ||
                String(product.brand || '').toLowerCase().includes(query) ||
                String(product.description || '').toLowerCase().includes(query) ||
                (Array.isArray(product.tags) && product.tags.some((tag) => String(tag).toLowerCase().includes(query)))
            );
        }
        return products;
    }, [allProducts, category, search]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    const pageItems = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);
    const loaded = status === 'ok';
    const isEmpty = loaded && (filtered.length === 0 || currentPage > totalPages);
    const shouldNoindex = Boolean(search) || isEmpty || status === 'error';

    const title = category !== 'All'
        ? `${category} | Technical Drawers Nairobi`
        : search
            ? `Search Results for "${search}" | Technical Drawers`
            : 'All Products | Technical Drawers Nairobi';
    const description = category !== 'All'
        ? `Shop ${category} in Nairobi. Quality engineering equipment for STEM students in Kenya.`
        : search
            ? `Find ${search} at Technical Drawers in Nairobi.`
            : 'Browse engineering equipment, calculators, drawing tools, safety gear and stationery for STEM students in Nairobi.';
    const canonical = `${SITE}${buildUrl({ category, page: currentPage })}`;
    const visibleCategories = showAllCategories ? CATEGORIES : CATEGORIES.slice(0, 6);

    const pageNumbers = (() => {
        const count = Math.min(totalPages, 5);
        return Array.from({ length: count }, (_, index) => {
            if (totalPages <= 5 || currentPage <= 3) return index + 1;
            if (currentPage >= totalPages - 2) return totalPages - 4 + index;
            return currentPage - 2 + index;
        });
    })();

    return (
        <>
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={canonical} />
                {shouldNoindex && <meta name="robots" content="noindex, follow" />}
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:url" content={canonical} />
                <meta name="twitter:title" content={title} />
                <meta name="twitter:description" content={description} />
            </Helmet>

            <section className="py-8 md:py-12 bg-slate-200">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl md:text-2xl font-extrabold text-secondary mb-4">
                            {search ? `Search Results for "${search}"` : category !== 'All' ? category : 'Our Products'}
                        </h1>
                        {loaded && (
                            <p className="text-text-light text-sm md:text-base mt-1">{filtered.length} products found</p>
                        )}
                    </div>

                    <nav aria-label="Filter by category" className="bg-white rounded-lg shadow-md p-4 md:p-6 mb-8">
                        <div className="flex items-center justify-between mb-2">
                            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Filter by Category</h2>
                            <button
                                type="button"
                                onClick={() => setShowAllCategories((value) => !value)}
                                className="md:hidden text-xs text-accent hover:text-accent-hover transition font-medium"
                            >
                                {showAllCategories ? 'Show Less' : 'See All'}
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {visibleCategories.map((item) => (
                                <Link
                                    key={item}
                                    to={buildUrl({ category: item })}
                                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition whitespace-nowrap ${
                                        category === item ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                                >
                                    {item}
                                </Link>
                            ))}
                        </div>
                    </nav>

                    {status === 'loading' && <SkeletonGrid />}

                    {status === 'error' && (
                        <div className="text-center py-12 bg-white rounded-lg shadow">
                            <p className="text-gray-600">We couldn't load products right now. Please refresh, or message us on WhatsApp.</p>
                        </div>
                    )}

                    {loaded && isEmpty && (
                        <div className="text-center py-12 bg-white rounded-lg shadow">
                            <p className="text-gray-600">
                                {search
                                    ? `No products matched "${search}".`
                                    : "We don't have items in this category listed yet."}{' '}
                                Message us on WhatsApp and we'll check stock for you.
                            </p>
                            <Link to="/products" className="btn btn-primary mt-4 inline-block">View all products</Link>
                        </div>
                    )}

                    {loaded && !isEmpty && (
                        <>
                            <p className="mb-4 text-sm text-gray-600">Showing {pageItems.length} of {filtered.length} products</p>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                                {pageItems.map((product) => (
                                    <ProductCard key={product._id} product={product} />
                                ))}
                            </div>

                            {totalPages > 1 && (
                                <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-2 mt-8">
                                    {currentPage > 1 && (
                                        <Link
                                            to={buildUrl({ category, search, page: currentPage - 1 })}
                                            rel="prev"
                                            onClick={() => window.scrollTo({ top: 0 })}
                                            className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-gray-700 hover:bg-gray-100"
                                        >
                                            Previous
                                        </Link>
                                    )}
                                    {pageNumbers.map((page) => (
                                        <Link
                                            key={page}
                                            to={buildUrl({ category, search, page })}
                                            aria-current={page === currentPage ? 'page' : undefined}
                                            onClick={() => window.scrollTo({ top: 0 })}
                                            className={`w-10 h-10 rounded-lg text-sm font-medium flex items-center justify-center ${
                                                page === currentPage ? 'bg-primary text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
                                            }`}
                                        >
                                            {page}
                                        </Link>
                                    ))}
                                    {currentPage < totalPages && (
                                        <Link
                                            to={buildUrl({ category, search, page: currentPage + 1 })}
                                            rel="next"
                                            onClick={() => window.scrollTo({ top: 0 })}
                                            className="px-4 py-2 rounded-lg text-sm font-medium bg-white text-gray-700 hover:bg-gray-100"
                                        >
                                            Next
                                        </Link>
                                    )}
                                </nav>
                            )}
                        </>
                    )}
                </div>
            </section>
        </>
    );
};

export default Products;
