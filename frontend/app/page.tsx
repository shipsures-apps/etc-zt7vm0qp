"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [bagItemCount, setBagItemCount] = useState(3);

  // Sample data for featured collections
  const collections = [
    { id: 1, name: "T-shirts & Tops", image: "/images/collection-tops.jpg" },
    { id: 2, name: "Hoodies & Sweatshirts", image: "/images/collection-hoodies.jpg" },
    { id: 3, name: "Sweaters & Knitwear", image: "/images/collection-knitwear.jpg" },
    { id: 4, name: "Jackets & Coats", image: "/images/collection-jackets.jpg" },
    { id: 5, name: "Trousers & Pants", image: "/images/collection-trousers.jpg" },
  ];

  // Sample data for new arrivals
  const newArrivals = [
    { id: 1, name: "Essential Cotton Tee", price: "€39", image: "/images/product-1.jpg", colors: ["#2D543D", "#E6D3B3", "#1A1A1A"] },
    { id: 2, name: "Minimal Hoodie", price: "€79", image: "/images/product-2.jpg", colors: ["#3C3C3C", "#1A1A1A"] },
    { id: 3, name: "Oversized Knit Sweater", price: "€95", image: "/images/product-3.jpg", colors: ["#3C2F2F", "#E6D3B3"] },
    { id: 4, name: "Tailored Blazer", price: "€165", image: "/images/product-4.jpg", colors: ["#1A1A1A", "#2D543D"] },
  ];

  // Sample data for bestsellers
  const bestsellers = [
    { id: 1, name: "Classic Crew Neck", price: "€45", image: "/images/bestseller-1.jpg" },
    { id: 2, name: "Relaxed Fit Jeans", price: "€89", image: "/images/bestseller-2.jpg" },
    { id: 3, name: "Wool Blend Coat", price: "€175", image: "/images/bestseller-3.jpg" },
    { id: 4, name: "Cashmere Scarf", price: "€65", image: "/images/bestseller-4.jpg" },
  ];

  return (
    <div className="stylien-homepage">
      {/* Announcement Bar */}
      <div className="announcement-bar">
        <p>Complimentary shipping on orders over €100</p>
      </div>

      {/* Navigation */}
      <header className="site-header">
        <div className="header-container">
          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`main-navigation ${isMenuOpen ? 'open' : ''}`}>
            <Link href="/" className="logo">STYLIEN</Link>
            <Link href="/new-arrivals">New Arrivals</Link>
            <Link href="/clothing">Clothing</Link>
            <Link href="/collections">Collections</Link>
            <Link href="/about">About</Link>
          </nav>

          <div className="header-icons">
            <button className="search-icon" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/>
                <path d="M20 20L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <Link href="/bag" className="bag-icon" aria-label={`Shopping bag with ${bagItemCount} items`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" stroke="currentColor" strokeWidth="2"/>
              </svg>
              {bagItemCount > 0 && (
                <span className="bag-count">{bagItemCount}</span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>DRESS BEYOND THE ORDINARY</h1>
          <p>Discover our new collection crafted with sustainable materials and timeless design.</p>
          <Link href="/collections" className="cta-button">EXPLORE COLLECTION</Link>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="featured-collections">
        <h2>Shop by Category</h2>
        <div className="collections-grid">
          {collections.map((collection) => (
            <Link href={`/collections/${collection.id}`} key={collection.id} className="collection-item">
              <div className="collection-image" style={{ backgroundImage: `url(${collection.image})` }} />
              <h3>{collection.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="new-arrivals">
        <div className="section-header">
          <h2>New Arrivals</h2>
          <Link href="/new-arrivals" className="view-all">View all</Link>
        </div>
        <div className="products-grid">
          {newArrivals.map((product) => (
            <div key={product.id} className="product-card">
              <Link href={`/products/${product.id}`}>
                <div className="product-image" style={{ backgroundImage: `url(${product.image})` }} />
              </Link>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">{product.price}</p>
                <div className="colors">
                  {product.colors.map((color, index) => (
                    <span key={index} className="color-swatch" style={{ backgroundColor: color }}></span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Campaign */}
      <section className="brand-campaign">
        <div className="campaign-content">
          <h2>The STYLIEN Identity</h2>
          <p>Premium essentials designed for everyday elegance. Our pieces are crafted with attention to detail, quality materials, and timeless silhouettes that transcend seasons.</p>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bestsellers">
        <div className="section-header">
          <h2>Bestsellers</h2>
          <Link href="/bestsellers" className="view-all">View all</Link>
        </div>
        <div className="products-grid">
          {bestsellers.map((product) => (
            <div key={product.id} className="product-card">
              <Link href={`/products/${product.id}`}>
                <div className="product-image" style={{ backgroundImage: `url(${product.image})` }} />
              </Link>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <div className="newsletter-content">
          <h2>ENTER THE WORLD OF STYLIEN</h2>
          <p>Subscribe to receive updates on new arrivals, special offers and other relevant news.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Enter your email" required />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-content">
          <div className="footer-column">
            <h3>Customer Service</h3>
            <ul>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/shipping">Shipping</Link></li>
              <li><Link href="/returns">Returns</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>About STYLIEN</h3>
            <ul>
              <li><Link href="/about">Our Story</Link></li>
              <li><Link href="/sustainability">Sustainability</Link></li>
              <li><Link href="/stores">Store Locations</Link></li>
              <li><Link href="/careers">Careers</Link></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>Connect</h3>
            <div className="social-links">
              <Link href="https://instagram.com" aria-label="Instagram">Instagram</Link>
              <Link href="https://facebook.com" aria-label="Facebook">Facebook</Link>
              <Link href="https://pinterest.com" aria-label="Pinterest">Pinterest</Link>
            </div>
            <div className="newsletter-signup">
              <h4>Newsletter</h4>
              <form>
                <input type="email" placeholder="Your email" />
                <button type="submit">→</button>
              </form>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} STYLIEN. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}