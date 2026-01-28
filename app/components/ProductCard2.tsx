"use client";

import React, { useState } from 'react';
import { useCart, Product } from '../contexts/CartContext';
import { useToast } from './ToastProvider';

interface ProductCardProps {
    product: Product;
}

function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart();
    const { showToast } = useToast();
    const [imageError, setImageError] = useState(false);

    const handleAddToCart = () => {
        addToCart(product);
        showToast(`${product.title} added to cart!`, 'success');
    };

    const imageUrl = product.images && product.images.length > 0 ? product.images[0] : null;

    return (
        <div className="flex flex-col rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:shadow-lg transition-shadow product-card w-full max-w-sm mx-auto">
            {!imageError && imageUrl ? (
                <img
                    src={imageUrl}
                    alt={product.title}
                    className="w-full h-64 object-cover"
                    onError={() => setImageError(true)}
                />
            ) : (
                <div className="w-full h-64 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                    <svg className="w-16 h-16 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                    </svg>
                </div>
            )}
            <div className="p-4 flex flex-col gap-2 grow">
                <h2 className="text-lg font-semibold text-black dark:text-zinc-50 line-clamp-2">
                    {product.title}
                </h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{product.category.name}</p>
                <p className="text-xl font-bold text-black dark:text-zinc-50">
                    ${product.price.toFixed(2)}
                </p>
                <button
                    onClick={handleAddToCart}
                    className="mt-auto w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
}

export default ProductCard;