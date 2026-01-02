
import React, { useState, useRef, useEffect } from 'react';
import type { View } from './types';
import type { Currency } from './currency';
import { allProducts } from './products';

// SVG Icons
const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
);

const CartIcon = () => (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const MenuLink: React.FC<{ onClick?: () => void, children: React.ReactNode, className?: string, onMouseEnter?: () => void }> = ({ onClick, children, className = "", onMouseEnter }) => {
    const baseClassName = "text-sm font-bold text-white hover:text-[#f78df6] transition-colors duration-200 uppercase tracking-widest flex items-center gap-2 px-6 h-full " + className;
    return <button onClick={onClick} onMouseEnter={onMouseEnter} className={baseClassName}>{children}</button>;
};

interface HeaderProps {
    onNavigate: (view: View, payload?: any) => void;
    currency: Currency;
    onCurrencyChange: (currency: Currency) => void;
    cartCount: number;
    onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currency, onCurrencyChange, cartCount, onCartClick }) => {
    const [isMakeupMenuOpen, setIsMakeupMenuOpen] = useState(false);
    const makeupProducts = allProducts.filter(p => p.category === 'makeup').slice(0, 3);

    return (
        <header className="sticky top-0 z-40 w-full flex flex-col shadow-md">
            {/* Top Bar - Branding & Logo */}
            <div className="bg-white w-full border-b border-gray-100">
                <div className="container mx-auto px-4 flex justify-between items-center py-4">
                    <div className="flex items-center gap-4 w-1/3">
                        <select
                            value={currency}
                            onChange={(e) => onCurrencyChange(e.target.value as Currency)}
                            className="text-xs font-bold bg-transparent border-none focus:ring-0 cursor-pointer text-gray-800"
                        >
                            <option value="EUR">EUR (€)</option>
                            <option value="USD">USD ($)</option>
                            <option value="GBP">GBP (£)</option>
                        </select>
                    </div>

                    <div className="flex justify-center w-1/3">
                        <button onClick={() => onNavigate('home')} className="hover:opacity-80 transition-opacity">
                            <img 
                                src="https://i0.wp.com/vellaperfumeria.com/wp-content/uploads/2025/06/1000003724-removebg-preview.png" 
                                alt="Vellaperfumeria" 
                                className="h-16 md:h-20 w-auto" 
                            />
                        </button>
                    </div>

                    <div className="flex justify-end items-center gap-6 w-1/3">
                        <button onClick={onCartClick} className="relative text-gray-800 hover:text-[#f78df6] transition-colors">
                            <CartIcon />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-[#f78df6] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Full-Width Navigation Bar */}
            <div className="bg-black w-full relative" onMouseLeave={() => setIsMakeupMenuOpen(false)}>
                <div className="container mx-auto">
                    <nav className="flex justify-center items-center h-14">
                        <MenuLink onClick={() => onNavigate('home')}>Inicio</MenuLink>
                        
                        {/* Mega Menu Makeup Trigger */}
                        <div className="h-full" onMouseEnter={() => setIsMakeupMenuOpen(true)}>
                            <MenuLink onClick={() => onNavigate('products', 'makeup')}>
                                Maquillaje <ChevronDownIcon />
                            </MenuLink>
                        </div>

                        <MenuLink onClick={() => onNavigate('products', 'skincare')}>Cuidado Facial</MenuLink>
                        <MenuLink onClick={() => onNavigate('ofertas')}>Ofertas</MenuLink>
                        <MenuLink onClick={() => onNavigate('catalog')}>Catálogo</MenuLink>
                        <MenuLink onClick={() => onNavigate('blog')}>Blog</MenuLink>
                    </nav>
                </div>

                {/* Mega Menu Dropdown - Maquillaje */}
                <div 
                    className={`absolute top-full left-0 w-full bg-[#0a0a0a] border-t border-gray-800 shadow-2xl transition-all duration-300 transform origin-top ${
                        isMakeupMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                    }`}
                >
                    <div className="container mx-auto py-10 px-6">
                        <div className="grid grid-cols-4 gap-12">
                            {/* Column 1: Links & Categories */}
                            <div className="flex flex-col gap-6">
                                <h4 className="text-[#f78df6] text-xs font-black uppercase tracking-[0.2em] border-b border-gray-800 pb-2">Categorías</h4>
                                <ul className="flex flex-col gap-3">
                                    <li><button onClick={() => onNavigate('products', 'makeup')} className="text-gray-400 hover:text-white text-sm transition-colors uppercase">Ver todo maquillaje</button></li>
                                    <li><button className="text-gray-400 hover:text-white text-sm transition-colors uppercase">Rostro</button></li>
                                    <li><button className="text-gray-400 hover:text-white text-sm transition-colors uppercase">Labios</button></li>
                                    <li><button className="text-gray-400 hover:text-white text-sm transition-colors uppercase">Ojos</button></li>
                                    <li><button className="text-gray-400 hover:text-white text-sm transition-colors uppercase">Uñas</button></li>
                                </ul>
                                <div className="mt-4 p-4 bg-gray-900/50 rounded-lg border border-gray-800">
                                    <p className="text-xs text-gray-400 italic">"La belleza comienza en el momento en que decides ser tú misma."</p>
                                </div>
                            </div>

                            {/* Columns 2-4: Featured Products with Extensive Descriptions */}
                            {makeupProducts.map((product) => (
                                <div key={product.id} className="group flex flex-col gap-4">
                                    <div className="relative overflow-hidden rounded-xl aspect-square bg-white p-4">
                                        <img 
                                            src={product.imageUrl} 
                                            alt={product.name} 
                                            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" 
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex justify-between items-start">
                                            <h3 className="text-white font-bold text-sm leading-tight group-hover:text-[#f78df6] transition-colors">{product.name}</h3>
                                            <span className="text-[#f78df6] font-bold text-sm">{product.price}€</span>
                                        </div>
                                        
                                        {/* Color Variables Display */}
                                        {product.variants && product.variants["Tono"] && (
                                            <div className="flex gap-1.5 mt-1">
                                                {product.variants["Tono"].map((v, i) => (
                                                    <div 
                                                        key={i} 
                                                        className="w-3.5 h-3.5 rounded-full border border-gray-700 shadow-sm" 
                                                        style={{ backgroundColor: v.colorCode }}
                                                        title={v.value}
                                                    />
                                                ))}
                                                <span className="text-[10px] text-gray-500 ml-1">+{product.variants["Tono"].length} tonos</span>
                                            </div>
                                        )}

                                        {/* Extensive Description in Dropdown */}
                                        <p className="text-gray-500 text-[11px] leading-relaxed line-clamp-4 mt-2 group-hover:text-gray-300 transition-colors">
                                            {product.description}
                                        </p>
                                        
                                        <button 
                                            onClick={() => onNavigate('productDetail', product)}
                                            className="mt-2 text-[#f78df6] text-[10px] font-black uppercase tracking-widest border-b border-[#f78df6] w-fit pb-0.5 hover:text-white hover:border-white transition-all"
                                        >
                                            Explorar detalles
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .hover-underline-effect {
                    display: inline-block;
                    position: relative;
                }
                .hover-underline-effect::after {
                    content: '';
                    position: absolute;
                    width: 100%;
                    transform: scaleX(0);
                    height: 2px;
                    bottom: -2px;
                    left: 0;
                    background-color: #f78df6;
                    transform-origin: bottom right;
                    transition: transform 0.25s ease-out;
                }
                .hover-underline-effect:hover::after {
                    transform: scaleX(1);
                    transform-origin: bottom left;
                }
            `}</style>
        </header>
    );
};

export default Header;
