import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const NotFound = () => (
    <>
        <Helmet>
            <title>Page not found | Technical Drawers</title>
            <meta name="description" content="The requested page could not be found at Technical Drawers." />
            <meta name="robots" content="noindex, follow" />
        </Helmet>
        <div className="container mx-auto px-4 py-16 text-center">
            <h1 className="text-2xl font-bold text-secondary">Page not found</h1>
            <p className="mt-2 text-gray-600">The page you're looking for doesn't exist or has moved.</p>
            <Link to="/products" className="btn btn-primary mt-4 inline-block">Browse products</Link>
        </div>
    </>
);

export default NotFound;
