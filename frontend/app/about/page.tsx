"use client";

import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link href="/">Home</Link> / <span> About</span>
        </nav>

        <h1>Our Story</h1>

        <div className="about-content">
          <div className="about-section">
            <h2>The STYLIEN Philosophy</h2>
            <p>
              At STYLIEN, we believe in the power of simplicity. Our approach to fashion centers 
              on creating timeless pieces that transcend seasonal trends. We focus on quality 
              craftsmanship, sustainable practices, and designs that celebrate individuality 
              without sacrificing elegance.
            </p>
          </div>

          <div className="about-section">
            <h2>Sustainable Luxury</h2>
            <p>
              We are committed to responsible fashion. Our collections are created with ethically 
              sourced materials and produced in facilities that prioritize fair labor practices. 
              By choosing STYLIEN, you're investing in pieces designed to last, reducing the 
              environmental impact of fast fashion.
            </p>
          </div>

          <div className="about-section">
            <h2>Craftsmanship</h2>
            <p>
              Every STYLIEN garment is the result of meticulous attention to detail. From the 
              initial concept to the final stitch, our pieces are crafted with precision and care. 
              We work exclusively with skilled artisans who share our commitment to excellence.
            </p>
          </div>

          <div className="about-section">
            <h2>Timeless Design</h2>
            <p>
              Our design philosophy is rooted in minimalism and functionality. We create versatile 
              pieces that seamlessly integrate into any wardrobe, offering endless styling possibilities. 
              Each collection is thoughtfully curated to ensure every item earns its place in your closet.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}