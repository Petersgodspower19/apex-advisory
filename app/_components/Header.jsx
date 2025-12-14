"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { GrBusinessService } from "react-icons/gr";

function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const headerClasses = `
        fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out
        ${isScrolled 
            ? 'bg-slate-900/95 backdrop-blur-lg shadow-2xl shadow-slate-900/50 py-3' 
            : 'bg-transparent py-5'
        }
    `;

    const navItems = [
        { name: 'Home', href: '/' },
        { name: 'Services', href: '#services' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header className={headerClasses}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="shrink-0">
                        <Link 
                            href="/" 
                            className="text-xl flex items-center gap-2.5 font-light text-white hover:text-cyan-400 transition-all duration-300 group"
                        >
                            <div className="text-2xl text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                                <GrBusinessService />
                            </div>
                            <span className="font-light tracking-wide">
                                Apex <span className="font-semibold">Advisory</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <Link 
                                key={item.name}
                                href={item.href} 
                                className="relative text-sm font-light text-gray-300 hover:text-white transition-colors duration-300 group"
                            >
                                {item.name}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-linear-to-r from-blue-400 to-cyan-400 group-hover:w-full transition-all duration-300" />
                            </Link>
                        ))}
                        <button className="px-6 py-2.5 text-sm font-medium bg-linear-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300">
                            Get Started
                        </button>
                    </nav>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-white hover:text-cyan-400 focus:outline-none transition-colors duration-300"
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div 
                className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
                    isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
                <div className="bg-slate-900/98 backdrop-blur-lg border-t border-white/10 mt-4">
                    <nav className="flex flex-col space-y-1 px-4 sm:px-6 py-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="block py-3 px-4 text-base font-light text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300"
                            >
                                {item.name}
                            </Link>
                        ))}
                        <button className="w-full mt-3 px-6 py-3 text-sm font-medium bg-linear-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300">
                            Get Started
                        </button>
                    </nav>
                </div>
            </div>

            {/* Decorative bottom border when scrolled */}
            {isScrolled && (
                <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-400/30 to-transparent" />
            )}
        </header>
    );
}

export default Header;