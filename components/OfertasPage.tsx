
import React from 'react';
import { ProductCard } from './ProductCard';
import type { Product } from './types';
import type { Currency } from './currency';
import { allProducts } from './products';

interface BannerOffer {
    id: number;
    title: string;
    subtitle: string;
    imageUrl: string;
    actionText: string;
    linkProductIds?: number[];
    isExternal?: boolean;
    linkUrl?: string;
    colSpan?: string; // Tailwind class for column span
}

// Banners actualizados para eliminar herramientas y enfocar en belleza/The ONE
const banners: BannerOffer[] = [
    {
        id: 1,
        title: "Perfección con THE ONE",
        subtitle: "Maquillaje inteligente que se adapta a tu ritmo con hasta 40% Dto.",
        imageUrl: "https://media-cdn.oriflame.com/productImage?externalMediaId=product-management-media%2FProducts%2F46906%2F46906_1.png",
        actionText: "VER SELECCIÓN",
        linkProductIds: [46906, 47188, 46134],
        colSpan: "md:col-span-2"
    },
    {
        id: 2,
        title: "Azur refinado para él",
        subtitle: "Elegancia masculina Giordani Gold",
        imageUrl: "https://media-cdn.oriflame.com/contentImage?externalMediaId=bda12c88-dee7-425a-9a32-8414adcf7d9f&name=Promo_split_single_2&inputFormat=jpg",
        actionText: "VER FRAGANCIA",
        linkProductIds: [47502],
    },
    {
        id: 3,
        title: "Un viaje a la Riviera",
        subtitle: "Lujo y cuidado premium Novage+",
        imageUrl: "https://media-cdn.oriflame.com/contentImage?externalMediaId=eb8edbeb-1ff0-427f-878c-8b23062b1aa6&name=Promo_split_single_1&inputFormat=jpg",
        actionText: "DESCUBRIR",
        linkProductIds: [46319, 48675],
    },
    {
        id: 4,
        title: "Fragancias en Oferta",
        subtitle: "Divine y Giordani Gold con descuentos únicos",
        imageUrl: "https://media-cdn.oriflame.com/productImage?externalMediaId=product-management-media%2FProducts%2F38497%2FES%2F38497_1.png",
        actionText: "COMPRAR",
        linkProductIds: [38497, 47502],
        colSpan: "md:col-span-2"
    }
];

const OfertasPage: React.FC<{
    currency: Currency;
    onAddToCart: (product: Product, buttonElement: HTMLButtonElement | null, selectedVariant: Record<string, string> | null) => void;
    onQuickAddToCart: (product: Product, buttonElement: HTMLButtonElement | null, selectedVariant: Record<string, string> | null) => void;
    onProductSelect: (product: Product) => void;
    onQuickView: (product: Product) => void;
}> = ({ currency, onAddToCart, onQuickAddToCart, onProductSelect, onQuickView }) => {

    const scrollToProducts = (ids: number[]) => {
        const element = document.getElementById('promo-products');
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    };

    // Filtramos productos que están explícitamente en oferta o tienen precio reducido
    const promoProducts = allProducts.filter(p => 
        p.tag === 'OFERTA' || (p.regularPrice && p.price < p.regularPrice)
    );

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
            <div className="text-center mb-12 animate-fade-in">
                <span className="inline-block py-1 px-3 rounded-full bg-red-100 text-red-600 text-xs font-bold tracking-wide mb-3 border border-red-200 uppercase">
                    Catálogo 2026 - Ofertas Destacadas
                </span>
                <h1 className="text-4xl font-extrabold text-black tracking-tight font-serif mb-4">Ofertas Especiales</h1>
                <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
                    Descubre una selección exclusiva de alta cosmética y fragancias con precios de catálogo actualizados.
                </p>
            </div>

            {/* Banners Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                {banners.map((banner) => (
                    <div 
                        key={banner.id} 
                        className={`relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer transition-transform duration-300 hover:scale-[1.02] ${banner.colSpan || ''}`}
                        onClick={() => banner.linkProductIds ? scrollToProducts(banner.linkProductIds) : null}
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10"></div>
                        <img 
                            src={banner.imageUrl} 
                            alt={banner.title} 
                            className="w-full h-72 md:h-96 object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute bottom-0 left-0 p-8 z-20 w-full text-white">
                            <h3 className="text-3xl font-bold mb-2 leading-tight drop-shadow-md">{banner.title}</h3>
                            <p className="text-gray-200 text-base mb-6 font-medium opacity-90 drop-shadow-sm">{banner.subtitle}</p>
                            <button className="bg-[#f78df6] text-black text-xs font-bold py-3 px-6 rounded-full uppercase tracking-widest hover:bg-white transition-colors shadow-lg">
                                {banner.actionText}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Product List Section */}
            <div id="promo-products" className="scroll-mt-24">
                <div className="flex items-center justify-between mb-10 border-b border-gray-200 pb-6">
                    <div>
                        <h2 className="text-3xl font-bold text-black font-serif">Maquillaje y Belleza en Oferta</h2>
                        <p className="text-gray-500 mt-1">Ahorros directos sobre el precio de referencia del catálogo 2026</p>
                    </div>
                    <span className="bg-gray-100 px-4 py-2 rounded-full text-sm font-bold text-gray-700">
                        {promoProducts.length} Ofertas
                    </span>
                </div>
                
                {promoProducts.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
                        {promoProducts.map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                currency={currency}
                                onAddToCart={onAddToCart}
                                onQuickAddToCart={onQuickAddToCart}
                                onProductSelect={onProductSelect}
                                onQuickView={onQuickView}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                        <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-xl text-gray-500 font-medium">No hay productos en oferta en este momento.</p>
                        <p className="text-gray-400">Vuelve pronto para descubrir nuevas promociones.</p>
                    </div>
                )}
            </div>

            {/* Quality Promise Section */}
            <div className="mt-24 p-10 bg-black text-white rounded-3xl flex flex-col md:flex-row items-center gap-10">
                <div className="flex-1">
                    <h2 className="text-3xl font-bold mb-4">Promesa Vellaperfumeria</h2>
                    <p className="text-gray-400 leading-relaxed">
                        Todos nuestros productos en oferta mantienen los mismos estándares de calidad premium. 
                        Desde la alta cosmética sueca hasta nuestras fragancias icónicas, garantizamos autenticidad y satisfacción en cada pedido.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                    <div className="p-4 bg-white/10 rounded-xl text-center">
                        <span className="block text-2xl font-bold text-[#f78df6]">100%</span>
                        <span className="text-[10px] uppercase font-bold text-gray-300">Original</span>
                    </div>
                    <div className="p-4 bg-white/10 rounded-xl text-center">
                        <span className="block text-2xl font-bold text-[#f78df6]">24h</span>
                        <span className="text-[10px] uppercase font-bold text-gray-300">Gestión</span>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.6s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default OfertasPage;
