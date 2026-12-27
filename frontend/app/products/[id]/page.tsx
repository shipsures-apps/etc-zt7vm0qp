"use client";

import { useState } from "react";
import Link from "next/link";

type Color = {
  name: string;
  value: string;
};

type Product = {
  id: number;
  name: string;
  price: string;
  description: string;
  material: string;
  sizes: string[];
  colors: Color[];
  images: string[];
};

export default function ProductDetail() {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImage, setActiveImage] = useState<number>(0);

  // Sample product data
  const product: Product = {
    id: 1,
    name: "Essential Cotton Tee",
    price: "€39",
    description: "Crafted from premium organic cotton, this essential tee features a relaxed fit and timeless design. Perfect for layering or wearing on its own.",
    material: "100% Organic Cotton",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Forest Green", value: "#2D543D" },
      { name: "Warm Beige", value: "#E6D3B3" },
      { name: "Charcoal", value: "#3C3C3C" }
    ],
    images: [
      "/images/product-detail-1.jpg",
      "/images/product-detail-2.jpg",
      "/images/product-detail-3.jpg"
    ]
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  const handleAddToBag = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }
    
    if (!selectedColor) {
      alert("Please select a color");
      return;
    }
    
    // In a real app, this would add to cart
    alert(`Added to bag: ${product.name} (${selectedColor}, Size ${selectedSize}) x${quantity}`);
  };

  return (
    <div className="product-detail-page">
      <div className="product-container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link href="/">Home</Link> / 
          <Link href="/clothing"> Clothing</Link> / 
          <span> {product.name}</span>
        </nav>

        <div className="product-content">
          {/* Product Images */}
          <div className="product-images">
            <div className="image-gallery">
              {product.images.map((image, index) => (
                <button 
                  key={index} 
                  className={`thumbnail ${activeImage === index ? 'active' : ''}`}
                  onClick={() => setActiveImage(index)}
                >
                  <div 
                    className="thumbnail-image" 
                    style={{ backgroundImage: `url(${image})` }}
                  />
                </button>
              ))}
            </div>
            
            <div className="main-image">
              <div 
                className="image-display" 
                style={{ backgroundImage: `url(${product.images[activeImage]})` }}
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info">
            <h1>{product.name}</h1>
            <p className="price">{product.price}</p>
            
            <p className="description">{product.description}</p>
            
            <div className="product-details">
              <p><strong>Material:</strong> {product.material}</p>
            </div>
            
            <div className="selection-options">
              {/* Color Selection */}
              <div className="option-group">
                <h3>Color</h3>
                <div className="color-options">
                  {product.colors.map((color, index) => (
                    <button
                      key={index}
                      className={`color-option ${selectedColor === color.name ? 'selected' : ''}`}
                      onClick={() => setSelectedColor(color.name)}
                      aria-label={color.name}
                    >
                      <span 
                        className="color-preview" 
                        style={{ backgroundColor: color.value }}
                      />
                      <span className="color-name">{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Size Selection */}
              <div className="option-group">
                <div className="size-header">
                  <h3>Size</h3>
                  <button className="size-guide-link">Size Guide</button>
                </div>
                <div className="size-options">
                  {product.sizes.map((size, index) => (
                    <button
                      key={index}
                      className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Quantity Selector */}
              <div className="option-group">
                <h3>Quantity</h3>
                <div className="quantity-selector">
                  <button 
                    className="quantity-btn" 
                    onClick={decrementQuantity}
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="quantity-display">{quantity}</span>
                  <button 
                    className="quantity-btn" 
                    onClick={incrementQuantity}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
            
            <button 
              className="add-to-bag-button"
              onClick={handleAddToBag}
            >
              ADD TO BAG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}