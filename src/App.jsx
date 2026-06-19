import { useState, useEffect } from "react";

const PRODUCTS = [
  { id: 1, name: "Apple AirPods Pro (2nd Gen)", price: 189.99, originalPrice: 249.99, rating: 4.8, reviews: 82341, category: "Electronics", badge: "Best Seller", image: "🎧", description: "Active Noise Cancellation, Transparency Mode, Adaptive Audio" },
  { id: 2, name: "Samsung 65\" 4K QLED Smart TV", price: 897.99, originalPrice: 1299.99, rating: 4.6, reviews: 21543, category: "Electronics", badge: "Deal", image: "📺", description: "Quantum Dot technology, 120Hz refresh rate, Alexa built-in" },
  { id: 3, name: "Instant Pot Duo 7-in-1", price: 59.95, originalPrice: 99.99, rating: 4.7, reviews: 143892, category: "Kitchen", badge: "Best Seller", image: "🍲", description: "Pressure cooker, slow cooker, rice cooker, steamer, sauté, yogurt maker, warmer" },
  { id: 4, name: "Nike Air Max 270", price: 112.00, originalPrice: 160.00, rating: 4.5, reviews: 34210, category: "Clothing", badge: null, image: "👟", description: "Breathable mesh upper, Max Air unit in heel, rubber outsole" },
  { id: 5, name: "Kindle Paperwhite (16 GB)", price: 139.99, originalPrice: 159.99, rating: 4.8, reviews: 98021, category: "Electronics", badge: "Amazon's Choice", image: "📖", description: "6.8\" display, adjustable warm light, 10 weeks battery life, waterproof" },
  { id: 6, name: "LEGO Technic McLaren F1 Car", price: 179.99, originalPrice: 229.99, rating: 4.9, reviews: 5643, category: "Toys", badge: null, image: "🏎️", description: "1432 pieces, authentic design, display model with opening panels" },
  { id: 7, name: "Dyson V15 Detect Absolute", price: 649.99, originalPrice: 749.99, rating: 4.7, reviews: 12009, category: "Home", badge: "Premium", image: "🌀", description: "Laser dust detection, HEPA filtration, up to 60 min run time" },
  { id: 8, name: "The Psychology of Money", price: 14.99, originalPrice: 19.99, rating: 4.8, reviews: 67890, category: "Books", badge: "Best Seller", image: "📚", description: "Timeless lessons on wealth, greed, and happiness by Morgan Housel" },
  { id: 9, name: "Vitamix 5200 Blender", price: 349.95, originalPrice: 499.95, rating: 4.8, reviews: 29801, category: "Kitchen", badge: null, image: "🥤", description: "Variable speed control, self-cleaning, 64-oz container" },
  { id: 10, name: "Sony WH-1000XM5 Headphones", price: 278.00, originalPrice: 399.99, rating: 4.6, reviews: 41230, category: "Electronics", badge: "Deal", image: "🎵", description: "Industry-leading noise cancelling, 30hr battery, multipoint connection" },
  { id: 11, name: "Weber Spirit II Gas Grill", price: 529.00, originalPrice: 599.00, rating: 4.7, reviews: 8934, category: "Home", badge: null, image: "🔥", description: "3 burners, porcelain-enameled grates, grease management system" },
  { id: 12, name: "Adidas Ultraboost 22", price: 139.99, originalPrice: 190.00, rating: 4.5, reviews: 22107, category: "Clothing", badge: null, image: "👟", description: "Boost midsole, Primeknit upper, Continental rubber outsole" },
];

const CATEGORIES = ["All", "Electronics", "Kitchen", "Clothing", "Toys", "Home", "Books"];

const DEALS = [
  { label: "Up to 40% off Electronics", color: "#FF9900", sub: "Today only" },
  { label: "Kitchen Essentials Sale", color: "#067D62", sub: "Limited time" },
  { label: "Free Delivery on $25+", color: "#0066C0", sub: "Prime members" },
  { label: "Subscribe & Save 15%", color: "#C45500", sub: "Select items" },
];

const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    const filled = i <= Math.floor(rating);
    const partial = !filled && i === Math.ceil(rating) && rating % 1 > 0;
    stars.push(
      <span key={i} style={{ color: "#FF9900", fontSize: 14 }}>
        {filled ? "★" : partial ? "½" : "☆"}
      </span>
    );
  }
  return <span>{stars}</span>;
};

const ProductCard = ({ product, onAddToCart, onWishlist, wishlisted }) => {
  const [adding, setAdding] = useState(false);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAdd = () => {
    setAdding(true);
    onAddToCart(product);
    setTimeout(() => setAdding(false), 800);
  };

  return (
    <div style={{
      background: "#fff",
      border: "1px solid #ddd",
      borderRadius: 8,
      padding: "16px",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      cursor: "pointer",
      transition: "box-shadow 0.2s",
      position: "relative",
    }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.15)"}
      onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
    >
      {product.badge && (
        <div style={{
          position: "absolute", top: 10, left: 10,
          background: product.badge === "Best Seller" ? "#FF9900" : product.badge === "Deal" ? "#CC0C39" : product.badge === "Amazon's Choice" ? "#007185" : "#067D62",
          color: "#fff", fontSize: 11, fontWeight: 700,
          padding: "2px 8px", borderRadius: 4,
        }}>{product.badge}</div>
      )}
      <button
        onClick={(e) => { e.stopPropagation(); onWishlist(product.id); }}
        style={{ position: "absolute", top: 10, right: 10, background: "none", border: "none", cursor: "pointer", fontSize: 20, color: wishlisted ? "#CC0C39" : "#ccc" }}
      >{wishlisted ? "♥" : "♡"}</button>

      <div style={{ fontSize: 64, textAlign: "center", padding: "20px 0 10px" }}>{product.image}</div>

      <p style={{ fontSize: 14, color: "#0F1111", fontWeight: 500, margin: 0, lineHeight: 1.4, minHeight: 38 }}>{product.name}</p>
      <p style={{ fontSize: 12, color: "#565959", margin: 0, lineHeight: 1.3 }}>{product.description}</p>

      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
        <StarRating rating={product.rating} />
        <span style={{ fontSize: 12, color: "#007185" }}>{product.reviews.toLocaleString()}</span>
      </div>

      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span style={{ fontSize: 20, fontWeight: 700, color: "#0F1111" }}>${product.price.toFixed(2)}</span>
        <span style={{ fontSize: 13, color: "#565959", textDecoration: "line-through" }}>${product.originalPrice.toFixed(2)}</span>
        <span style={{ fontSize: 13, color: "#CC0C39", fontWeight: 600 }}>-{discount}%</span>
      </div>

      <p style={{ fontSize: 12, color: "#007600", margin: 0 }}>✓ In Stock — Free delivery</p>

      <button
        onClick={handleAdd}
        style={{
          marginTop: 4,
          background: adding ? "#067D62" : "#FFD814",
          border: "1px solid #FCD200",
          borderRadius: 20,
          padding: "8px 0",
          fontWeight: 600,
          fontSize: 14,
          cursor: "pointer",
          color: adding ? "#fff" : "#0F1111",
          transition: "all 0.2s",
        }}
      >
        {adding ? "✓ Added!" : "Add to Cart"}
      </button>
    </div>
  );
};

export default function AmazonClone() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [notification, setNotification] = useState(null);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setNotification(`"${product.name}" added to cart`);
    setTimeout(() => setNotification(null), 2500);
  };

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  let filtered = PRODUCTS.filter(p => {
    const matchCat = category === "All" || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  if (sortBy === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sortBy === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sortBy === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else if (sortBy === "reviews") filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);

  const handleSearch = () => setSearch(searchInput);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#EAEDED", minHeight: "100vh" }}>

      {/* Notification Toast */}
      {notification && (
        <div style={{
          position: "fixed", top: 80, right: 20, zIndex: 9999,
          background: "#067D62", color: "#fff",
          padding: "12px 20px", borderRadius: 8, fontSize: 14,
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          transition: "opacity 0.3s",
        }}>{notification}</div>
      )}

      {/* HEADER */}
      <header style={{ background: "#131921", color: "#fff", padding: "0 16px", position: "sticky", top: 0, zIndex: 1000 }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", gap: 16, height: 60 }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer", flexShrink: 0 }}>
            <span style={{ color: "#FF9900", fontSize: 22, fontWeight: 900, letterSpacing: -1 }}>amazon</span>
            <span style={{ color: "#FF9900", fontSize: 11 }}>.in</span>
          </div>

          {/* Deliver to */}
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", fontSize: 11, color: "#ccc", cursor: "pointer" }}>
            <span>📍 Deliver to</span>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>India</span>
          </div>

          {/* Search bar */}
          <div style={{ flex: 1, display: "flex", maxWidth: 700 }}>
            <select
              value={category === "All" ? "All" : category}
              onChange={e => setCategory(e.target.value)}
              style={{ background: "#ddd", border: "none", padding: "0 8px", fontSize: 12, borderRadius: "4px 0 0 4px", cursor: "pointer" }}
            >
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
            <input
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSearch()}
              placeholder="Search Amazon.in"
              style={{ flex: 1, padding: "8px 12px", border: "none", fontSize: 14, outline: "none" }}
            />
            <button
              onClick={handleSearch}
              style={{ background: "#FF9900", border: "none", padding: "0 16px", cursor: "pointer", borderRadius: "0 4px 4px 0", fontSize: 18 }}
            >🔍</button>
          </div>

          {/* Nav items */}
          <div style={{ display: "flex", gap: 20, alignItems: "center", flexShrink: 0 }}>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 11, color: "#ccc", cursor: "pointer" }}>
              <span>Hello, Sign in</span>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>Account & Lists ▾</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 11, color: "#ccc", cursor: "pointer" }}>
              <span>Returns</span>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>&amp; Orders</span>
            </div>
            <button
              onClick={() => setCartOpen(true)}
              style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, position: "relative" }}
            >
              <span style={{ fontSize: 28 }}>🛒</span>
              {cartCount > 0 && (
                <span style={{
                  position: "absolute", top: -6, right: -6,
                  background: "#FF9900", color: "#fff",
                  borderRadius: "50%", width: 20, height: 20,
                  fontSize: 11, fontWeight: 700,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>{cartCount}</span>
              )}
              <span style={{ fontWeight: 700, fontSize: 13 }}>Cart</span>
            </button>
          </div>
        </div>

        {/* Sub-nav */}
        <div style={{ background: "#232F3E", display: "flex", gap: 24, padding: "6px 16px", overflowX: "auto" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 20, width: "100%" }}>
            {["☰ All", "Today's Deals", "Customer Service", "Prime", "Amazon Pay", "Electronics", "Fashion", "Buy Again"].map(item => (
              <span key={item} style={{ color: "#fff", fontSize: 13, cursor: "pointer", whiteSpace: "nowrap", padding: "2px 0" }}
                onMouseEnter={e => e.target.style.textDecoration = "underline"}
                onMouseLeave={e => e.target.style.textDecoration = "none"}
              >{item}</span>
            ))}
          </div>
        </div>
      </header>

      {/* HERO BANNER */}
      <div style={{ background: "linear-gradient(135deg, #131921 0%, #232F3E 50%, #37475A 100%)", padding: "40px 16px", textAlign: "center" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <p style={{ color: "#FF9900", fontSize: 13, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 12px" }}>Limited Time Offer</p>
          <h1 style={{ color: "#fff", fontSize: 36, fontWeight: 900, margin: "0 0 12px", lineHeight: 1.2 }}>
            Great Indian Sale 🎉
          </h1>
          <p style={{ color: "#ccc", fontSize: 16, margin: "0 0 24px" }}>Up to 70% off on top brands. Free delivery on orders ₹499+</p>

          {/* Deal badges */}
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 24 }}>
            {DEALS.map((d, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.08)", border: `1px solid ${d.color}`, borderRadius: 8, padding: "10px 18px", textAlign: "center", cursor: "pointer" }}>
                <p style={{ color: d.color, fontWeight: 700, fontSize: 13, margin: 0 }}>{d.label}</p>
                <p style={{ color: "#ccc", fontSize: 11, margin: "2px 0 0" }}>{d.sub}</p>
              </div>
            ))}
          </div>

          <button style={{ background: "#FF9900", border: "none", color: "#131921", padding: "12px 32px", borderRadius: 24, fontWeight: 700, fontSize: 16, cursor: "pointer" }}
            onClick={() => setCategory("All")}
          >
            Shop All Deals →
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 16px" }}>

        {/* Category pills */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontWeight: 700, fontSize: 14, color: "#0F1111" }}>Browse:</span>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)} style={{
              background: category === c ? "#FF9900" : "#fff",
              border: `1px solid ${category === c ? "#FF9900" : "#ddd"}`,
              borderRadius: 20, padding: "6px 16px", fontSize: 13,
              cursor: "pointer", fontWeight: category === c ? 700 : 400,
              color: category === c ? "#131921" : "#565959",
              transition: "all 0.2s",
            }}>{c}</button>
          ))}

          {/* Sort */}
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13, color: "#565959" }}>Sort:</span>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              style={{ border: "1px solid #ddd", borderRadius: 6, padding: "6px 10px", fontSize: 13, cursor: "pointer" }}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Avg. Customer Review</option>
              <option value="reviews">Most Reviews</option>
            </select>
          </div>
        </div>

        {/* Results count */}
        <p style={{ fontSize: 14, color: "#565959", marginBottom: 16 }}>
          {search && <><strong style={{ color: "#0F1111" }}>"{search}"</strong> — </>}
          {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          {category !== "All" && <> in <strong style={{ color: "#0F1111" }}>{category}</strong></>}
        </p>

        {/* Product grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <p style={{ fontSize: 48, margin: 0 }}>🔍</p>
            <h2 style={{ color: "#0F1111", marginTop: 16 }}>No results found</h2>
            <p style={{ color: "#565959" }}>Try adjusting your search or browse a different category.</p>
            <button onClick={() => { setSearch(""); setSearchInput(""); setCategory("All"); }}
              style={{ background: "#FF9900", border: "none", borderRadius: 20, padding: "10px 28px", fontWeight: 700, cursor: "pointer", marginTop: 16 }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={addToCart} onWishlist={toggleWishlist} wishlisted={wishlist.includes(p.id)} />
            ))}
          </div>
        )}

        {/* Prime Banner */}
        <div style={{ background: "#00A8E1", borderRadius: 12, padding: "24px 32px", marginTop: 40, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <p style={{ color: "#fff", fontSize: 22, fontWeight: 900, margin: "0 0 6px" }}>prime</p>
            <p style={{ color: "#fff", fontSize: 16, margin: 0 }}>Free delivery, exclusive deals, & more</p>
          </div>
          <button style={{ background: "#fff", border: "none", borderRadius: 24, padding: "12px 28px", fontWeight: 700, fontSize: 14, cursor: "pointer", color: "#00A8E1" }}>
            Try Prime Free →
          </button>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ background: "#232F3E", color: "#ccc", padding: "32px 16px", marginTop: 48 }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{ width: "100%", background: "#37475A", color: "#fff", border: "none", padding: "12px", cursor: "pointer", fontSize: 13, borderRadius: 4, marginBottom: 24 }}>
            ↑ Back to top
          </button>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 24, marginBottom: 24 }}>
            {[
              { title: "Get to Know Us", links: ["Careers", "Blog", "About Amazon", "Investor Relations", "Amazon Devices"] },
              { title: "Make Money with Us", links: ["Sell products on Amazon", "Sell on Amazon Business", "Amazon Affiliate", "Become a Delivery Driver"] },
              { title: "Amazon Payment Products", links: ["Amazon Pay", "Amazon Rewards Visa", "Gift Cards", "Amazon Cash"] },
              { title: "Let Us Help You", links: ["COVID-19 and Amazon", "Your Account", "Returns Centre", "100% Purchase Protection", "Help"] },
            ].map(col => (
              <div key={col.title}>
                <h4 style={{ color: "#fff", fontSize: 14, marginBottom: 12, fontWeight: 700 }}>{col.title}</h4>
                {col.links.map(link => (
                  <p key={link} style={{ fontSize: 13, margin: "6px 0", cursor: "pointer" }}
                    onMouseEnter={e => e.target.style.color = "#fff"}
                    onMouseLeave={e => e.target.style.color = "#ccc"}
                  >{link}</p>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid #3a4553", paddingTop: 20, textAlign: "center" }}>
            <p style={{ color: "#FF9900", fontSize: 20, fontWeight: 900, margin: "0 0 8px" }}>amazon</p>
            <p style={{ fontSize: 12, margin: 0 }}>© 2024 Amazon Clone. Built with React. For educational purposes only.</p>
          </div>
        </div>
      </footer>

      {/* CART DRAWER */}
      {cartOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 9998, display: "flex" }}>
          <div onClick={() => setCartOpen(false)} style={{ flex: 1, background: "rgba(0,0,0,0.5)" }} />
          <div style={{ width: 420, background: "#fff", overflowY: "auto", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 20px", background: "#232F3E", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ color: "#fff", margin: 0, fontSize: 18 }}>🛒 Your Cart ({cartCount})</h2>
              <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}>✕</button>
            </div>

            <div style={{ flex: 1, padding: "16px 20px" }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 0" }}>
                  <p style={{ fontSize: 48, margin: 0 }}>🛒</p>
                  <h3 style={{ color: "#565959" }}>Your cart is empty</h3>
                  <button onClick={() => setCartOpen(false)} style={{ background: "#FF9900", border: "none", borderRadius: 20, padding: "10px 24px", fontWeight: 700, cursor: "pointer", marginTop: 12 }}>
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} style={{ display: "flex", gap: 12, padding: "16px 0", borderBottom: "1px solid #eee" }}>
                    <span style={{ fontSize: 40 }}>{item.image}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 4px", lineHeight: 1.3 }}>{item.name}</p>
                      <p style={{ fontSize: 14, color: "#CC0C39", fontWeight: 700, margin: "0 0 8px" }}>${item.price.toFixed(2)}</p>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <button onClick={() => updateQty(item.id, -1)} style={{ width: 28, height: 28, border: "1px solid #ddd", borderRadius: 4, cursor: "pointer", background: "#f7f7f7" }}>−</button>
                        <span style={{ fontWeight: 700, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} style={{ width: 28, height: 28, border: "1px solid #ddd", borderRadius: 4, cursor: "pointer", background: "#f7f7f7" }}>+</button>
                        <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: 8, background: "none", border: "none", color: "#CC0C39", cursor: "pointer", fontSize: 12 }}>Remove</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div style={{ padding: "16px 20px", borderTop: "1px solid #eee", background: "#fafafa" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                  <span style={{ fontSize: 15, fontWeight: 700 }}>Subtotal ({cartCount} items):</span>
                  <span style={{ fontSize: 18, fontWeight: 700, color: "#0F1111" }}>${cartTotal.toFixed(2)}</span>
                </div>
                <button style={{ width: "100%", background: "#FF9900", border: "1px solid #FCD200", borderRadius: 20, padding: "12px", fontWeight: 700, fontSize: 15, cursor: "pointer", color: "#0F1111", marginBottom: 8 }}>
                  Proceed to Checkout
                </button>
                <button onClick={() => setCart([])} style={{ width: "100%", background: "#fff", border: "1px solid #ddd", borderRadius: 20, padding: "10px", fontSize: 13, cursor: "pointer", color: "#565959" }}>
                  Clear Cart
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
