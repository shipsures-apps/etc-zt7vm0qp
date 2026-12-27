"use client";

import Link from "next/link";
import { useState } from "react";

export default function CollectionsPage() {
  // Sample data for all collections
  const allCollections = [
    { 
      id: 1, 
      name: "T-shirts & Tops", 
      description: "Essential pieces crafted from premium fabrics for everyday wear.",
      image: "/images/collection-tops.jpg",
      products: [
        { id: 1, name: "Essential Cotton Tee", price: "€39", image: "/images/product-1.jpg" },
        { id: 2, name: "Minimal Polo Shirt", price: "€49", image: "/images/product-2.jpg" },
        { id: 3, name: "Relaxed Linen Shirt", price: "€59", image: "/images/product-3.jpg" },
        { id: 4, name: "Classic Crew Neck", price: "€45", image: "/images/product-4.jpg" },
      ]
    },
    { 
      id: 2, 
      name: "Hoodies & Sweatshirts", 
      description: "Comfortable and stylish layers for casual moments.",
      image: "/images/collection-hoodies.jpg",
      products: [
        { id: 5, name: "Minimal Hoodie", price: "€79", image: "/images/product-5.jpg" },
        { id: 6, name: "Oversized Sweatshirt", price: "€69", image: "/images/product-6.jpg" },
        { id: 7, name: "French Terry Pullover", price: "€85", image: "/images/product-7.jpg" },
        { id: 8, name: "Zip-Up Hoodie", price: "€89", image: "/images/product-8.jpg" },
      ]
    },
    { 
      id: 3, 
      name: "Sweaters & Knitwear", 
      description: "Refined knits for elevated seasonal dressing.",
      image: "/images/collection-knitwear.jpg",
      products: [
        { id: 9, name: "Oversized Knit Sweater", price: "€95", image: "/images/product-9.jpg" },
        { id: 10, name: "Cable Knit Pullover", price: "€105", image: "/images/product-10.jpg" },
        { id: 11, name: "V-Neck Cardigan", price: "€89", image: "/images/product-11.jpg" },
        { id: 12, name: "Ribbed Turtleneck", price: "€99", image: "/images/product-12.jpg" },
      ]
    },
    { 
      id: 4, 
      name: "Jackets & Coats", 
      description: "Outerwear designed for both style and functionality.",
      image: "/images/collection-jackets.jpg",
      products: [
        { id: 13, name: "Tailored Blazer", price: "€165", image: "/images/product-13.jpg" },
        { id: 14, name: "Wool Blend Coat", price: "€175", image: "/images/product-14.jpg" },
        { id: 15, name: "Denim Jacket", price: "€119", image: "/images/product-15.jpg" },
        { id: 16, name: "Utility Field Jacket", price: "€149", image: "/images/product-16.jpg" },
      ]
    },
    { 
      id: 5, 
      name: "Trousers & Pants", 
      description: "Tailored bottoms for a refined silhouette.",
      image: "/images/collection-trousers.jpg",
      products: [
        { id: 17, name: "Relaxed Fit Jeans", price: "€89", image: "/images/product-17.jpg" },
        { id: 18, name: "Tailored Chinos", price: "€75", image: "/images/product-18.jpg" },
        { id: 19, name: "Wide-Leg Trousers", price: "€95", image: "/images/product-19.jpg" },
        { id: 20, name: "Slim-Fit Dress Pants", price: "€85", image: "/images/product-20.jpg" },
      ]
    },
  ];

  const [selectedCollectionId, setSelectedCollectionId] = useState(1);
  
  // Create a lookup object for easier access
  const collectionMap: Record<number, any> = {};
  allCollections.forEach(collection => {
    collectionMap[collection.id] = collection;
  });
  
  // Get selected collection with guaranteed fallback
  const selectedCollection = collectionMap[selectedCollectionId] || allCollections[0];

  return (
    <div className="collections-page">
      <div className="collections-container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link href="/">Home</Link> / <span> Collections</span>
        </nav>

        <h1>Collections</h1>

        {/* Collection Navigation */}
        <div className="collections-nav">
          {allCollections.map((collection) => (
            <button
              key={collection.id}
              className={`collection-tab ${selectedCollectionId === collection.id ? 'active' : ''}`}
              onClick={() => setSelectedCollectionId(collection.id)}
            >
              {collection.name}
            </button>
          ))}
        </div>

        {/* Collection Banner */}
        <div className="collection-banner">
          <div 
            className="banner-image" 
            style={{ backgroundImage: `url(${selectedCollection.image})` }}
          />
          <div className="banner-content">
            <h2>{selectedCollection.name}</h2>
            <p>{selectedCollection.description}</p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="collection-products">
          <div className="products-grid">
            {selectedCollection.products.map((product: any) => (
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
        </div>
      </div>
    </div>
  );
}