'use client';
import Image from 'next/image';
import React from 'react';

const navLinks = [
    { name: 'Home', href: '/', active: true },
    { name: 'About Us', href: '/about' },
    { name: 'Products & Services', href: '/products' },
    { name: 'Insurance Literacy', href: '/literacy' },
    { name: 'Advisory Services', href: '/advisory' },
    { name: 'Key People', href: '/key-people' },
    { name: 'Contact Us', href: '/contact' },
];

const Header: React.FC = () => (
    <header style={{
        background: '#fff',
        boxShadow: '0 1px 4px rgba(0,0,0,0.03)',
        padding: '0',
        position: 'relative',
        zIndex: 10,
    }}>
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            maxWidth: '100vw',
            padding: '0 2rem',
            height: '80px',
        }}>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', minWidth: 180 }}>
                <Image
                    src="/images/insurify.png"
                    alt="Solis Insurify Logo"
                    width={150}
                    height={50}
                    style={{ objectFit: 'contain' }}
                    priority
                />
            </div>
            {/* Navigation */}
            <nav style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                <ul style={{
                    display: 'flex',
                    gap: '2.5rem',
                    listStyle: 'none',
                    margin: 0,
                    padding: 0,
                }}>
                    {navLinks.map(link => (
                        <li key={link.name}>
                            <a
                                href={link.href}
                                style={{
                                    color: link.active ? '#f37021' : '#23293b',
                                    fontWeight: link.active ? 500 : 400,
                                    textDecoration: 'none',
                                    fontSize: '1.2rem',
                                    transition: 'color 0.2s',
                                }}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            {/* Get a Quote Button */}
            <div>
                <a
                    href="/get-quote"
                    style={{
                        background: '#f37021',
                        color: '#fff',
                        borderRadius: '12px',
                        padding: '0.7rem 1.5rem',
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        textDecoration: 'none',
                        boxShadow: '0 2px 8px rgba(243,112,33,0.08)',
                        transition: 'background 0.2s',
                        marginLeft: '1.5rem',
                        display: 'inline-block',
                    }}
                >
                    Get a Quote
                </a>
            </div>
        </div>
    </header>
);

export default Header;