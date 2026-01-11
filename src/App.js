import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUser , FaStar, FaSignOutAlt, FaEnvelope, FaLock, FaHome } from "react-icons/fa";
import "./App.css";  // Import App.css for component-specific styles
import "./index.css";  // Import index.css for global styles

/* Navbar Component */
function Navbar({ user, setUser , cartLength }) {
  const handleLogout = () => {
    setUser (null);
  };

  return (
    <nav className="navbar">
      <div className="navbar-spacer"></div>
      <h1 className="navbar-title">STP E-Commerce WEBSITE</h1>
      <div className="navbar-links">
        {user ? (
          <>
            <Link to="/" className="navbar-link">
              <FaUser  /> {user.email}
            </Link>
            <Link to="/cart" className="navbar-link">
              <FaShoppingCart /> Cart ({cartLength || 0})
            </Link>
            <button onClick={handleLogout} className="navbar-logout">
              <FaSignOutAlt /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/signin" className="navbar-link">
              <FaUser  /> Sign In
            </Link>
            <Link to="/cart" className="navbar-link">
              <FaShoppingCart /> Cart
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

/* Search Bar Component */
function SearchBar() {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search products..."
        className="search-input"
      />
      <button className="search-button">Search</button>
    </div>
  );
}

/* Category Menu Component */
function CategoryMenu({ setCategory }) {
  const categories = ["All", "Electronics", "Home Appliances", "Dress", "Books", "Shoes"];
  return (
    <div className="category-menu">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className="category-button"
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

/* Product Card Component */
function ProductCard({ product, user, cart, setCart }) {
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!user) {
      alert("Please sign in to add to cart.");
      navigate("/signin");
      return;
    }

    // Add product to cart
    setCart([...cart, product]);

    // Specific to sara@gmail.com: Navigate to cart after adding
    if (user.email === "sara@gmail.com") {
      navigate("/cart");
    }
     if (user.email === "pras@gmail.com") {
      navigate("/cart");
    }
     if (user.email === "tharun@gmail.com") {
      navigate("/cart");
    }
    // For other users, just add (stay on page)
  };

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />
      <h2 className="product-name">{product.name}</h2>
      <p className="product-price">₹{product.price}</p>
      <p className="product-delivery">Delivery: {product.delivery}</p>

      <div className="product-rating">
        {Array(product.rating)
          .fill(0)
          .map((_, i) => (
            <FaStar key={i} />
          ))}
      </div>

      <button onClick={handleAddToCart} className="add-to-cart-button">
        Add to Cart
      </button>
    </div>
  );
}

/* Product List Component */
function ProductList({ category, user, cart, setCart }) {
  const products = [
    {
      id: 1,
      name: "Smartphone",
      price: 15000,
      delivery: "2-3 days",
      rating: 4,
      image: "https://via.placeholder.com/200x200/2563eb/ffffff?text=Smartphone",
      category: "Electronics",
    },
    {
      id: 2,
      name: "Washing Machine",
      price: 22000,
      delivery: "3-5 days",
      rating: 5,
      image: "https://via.placeholder.com/200x200/ef4444/ffffff?text=Washing+Machine",
      category: "Home Appliances",
    },
    {
      id: 3,
      name: "Men’s T-Shirt",
      price: 500,
      delivery: "1-2 days",
      rating: 3,
      image: "https://via.placeholder.com/200x200/10b981/ffffff?text=T-Shirt",
      category: "Dress",
    },
    {
      id: 4,
      name: "Novel - Adventure",
      price: 350,
      delivery: "4-6 days",
      rating: 4,
      image: "https://via.placeholder.com/200x200/f59e0b/ffffff?text=Novel",
      category: "Books",
    },
    {
      id: 5,
      name: "Laptop",
      price: 45000,
      delivery: "2-4 days",
      rating: 5,
      image: "https://via.placeholder.com/200x200/8b5cf6/ffffff?text=Laptop",
      category: "Electronics",
    },
    {
      id: 6,
      name: "Refrigerator",
      price: 18000,
      delivery: "3-7 days",
      rating: 4,
      image: "https://via.placeholder.com/200x200/06b6d4/ffffff?text=Refrigerator",
      category: "Home Appliances",
    },
    {
      id: 7,
      name: "Sneakers",
      price: 1200,
      delivery: "1-3 days",
      rating: 4,
      image: "https://via.placeholder.com/200x200/ec4899/ffffff?text=Sneakers",
      category: "Shoes",
    },
    // New Gadgets/Products
    {
      id: 8,
      name: "Wireless Headphones",
      price: 2500,
      delivery: "1-2 days",
      rating: 4,
      image: "https://via.placeholder.com/200x200/3b82f6/ffffff?text=Headphones",
      category: "Electronics",
    },
    {
      id: 9,
      name: "Smart TV 55\"",
      price: 35000,
      delivery: "3-5 days",
      rating: 5,
      image: "https://via.placeholder.com/200x200/1e40af/ffffff?text=Smart+TV",
      category: "Electronics",
    },
    {
      id: 10,
      name: "Microwave Oven",
      price: 8000,
      delivery: "2-4 days",
      rating: 3,
      image: "https://via.placeholder.com/200x200/f97316/ffffff?text=Microwave",
      category: "Home Appliances",
    },
    {
      id: 11,
      name: "Jeans - Slim Fit",
      price: 1500,
      delivery: "1-2 days",
      rating: 4,
      image: "https://via.placeholder.com/200x200/059669/ffffff?text=Jeans",
      category: "Dress",
    },
    {
      id: 12,
      name: "Cookbook - Recipes",
      price: 600,
      delivery: "4-6 days",
      rating: 5,
      image: "https://via.placeholder.com/200x200/84cc16/ffffff?text=Cookbook",
      category: "Books",
    },
    {
      id: 13,
      name: "Leather Boots",
      price: 3000,
      delivery: "2-3 days",
      rating: 4,
      image: "https://via.placeholder.com/200x200/7c3aed/ffffff?text=Boots",
      category: "Shoes",
    },
    {
      id: 14,
      name: "LG TV",
      price: 83000,
      delivery: "2-3 days",
      rating: 4,
      image: "https://via.placeholder.com/200x200/7c3aed/ffffff?text=Boots",
      category: "Electronics",
    },
    {
      id: 15,
      name: "T-shirts",
      price: 3000,
      delivery: "2-3 days",
      rating: 4,
      image: "https://via.placeholder.com/200x200/7c3aed/ffffff?text=Boots",
      category: "Dress",
    },
    {
      id: 16,
      name: "PS-1",
      price: 300,
      delivery: "2-3 days",
      rating: 4,
      image: "https://via.placeholder.com/200x200/7c3aed/ffffff?text=Boots",
      category: "Books",
    },
     {
      id: 17,
      name: "PS-2",
      price: 350,
      delivery: "2-3 days",
      rating: 4,
      image: "https://via.placeholder.com/200x200/7c3aed/ffffff?text=Boots",
      category: "Books",
    },
  ];

  const filtered =
    category === "All" ? products : products.filter((p) => p.category === category);

  return (
    <div className="product-list">
      {filtered.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          user={user}
          cart={cart}
          setCart={setCart}
        />
      ))}
    </div>
  );
}

/* Home Page */
function Home({ user, cart, setCart }) {
  const [category, setCategory] = useState("All");

  return (
    <div className="home">
      <SearchBar />
      <CategoryMenu setCategory={setCategory} />
      <ProductList category={category} user={user} cart={cart} setCart={setCart} />
    </div>
  );
}

/* Sign In Page - Enhanced Attractive Version */
function SignIn({ setUser  }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(""); // For success/error messages
  const navigate = useNavigate();

  const users = [
    { email: "sara@gmail.com", password: "12345" },
    { email: "pras@gmail.com", password: "123456" },
    { email: "tharun@gmail.com", password: "1234567" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const validUser  = users.find((u) => u.email === email && u.password === password);
    if (validUser ) {
      setUser ({ email: validUser .email });
      setMessage("Login successful! Redirecting...");
      setTimeout(() => {
        setMessage("");
        navigate("/");
      }, 1500);
    } else {
      setMessage("Invalid email or password. Please try again.");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const handleBackToHome = () => {
    navigate("/");
  };

  return (
    <div className="signin-page">
      <div className="signin-card">
        <div className="signin-header">
          <FaUser  className="signin-icon" />
          <h2 className="signin-title">Welcome Back</h2>
          <p className="signin-subtitle">Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit} className="signin-form">
          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="signin-input"
              required
            />
          </div>
          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="signin-input"
              required
            />
          </div>
          <button type="submit" className="signin-button">Sign In</button>
        </form>
        {message && <p className={`signin-message ${message.includes('successful') ? 'success' : 'error'}`}>{message}</p>}
        <div className="signin-footer">
          <button type="button" onClick={handleBackToHome} className="back-button">
            <FaHome /> Back to Home
          </button>
          <p className="signin-hint">Test Profiles: sara@gmail.com (12345), pras@gmail.com (123456), tharun@gmail.com (1234567)</p>
        </div>
      </div>
    </div>
  );
}

/* Cart Page */
function Cart({ user, cart, setCart }) {
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (!user) {
    return (
      <div className="cart">
        <h2 className="cart-title">Your Cart</h2>
        <p className="cart-empty">Please sign in to view cart.</p>
      </div>
    );
  }
  

  return (
    <div className="cart">
      <h2 className="cart-title">Your Cart ({cart.length} items)</h2>
      {cart.length === 0 ? (
        <p className="cart-empty">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-items">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="cart-remove-button">
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <strong>Total: ₹{total}</strong>
          </div>
        </>
      )}
    </div>
  );
}

/* Main App */
function App() {
  const [user, setUser ] = useState(null);
  const [cart, setCart] = useState([]);

  return (
    <Router>
      <Navbar user={user} setUser ={setUser } cartLength={cart.length} />
      <Routes>
        <Route path="/" element={<Home user={user} cart={cart} setCart={setCart} />} />
        <Route path="/signin" element={<SignIn setUser ={setUser } />} />
        <Route path="/cart" element={<Cart user={user} cart={cart} setCart={setCart} />} />
      </Routes>
    </Router>
  );
}

export default App;