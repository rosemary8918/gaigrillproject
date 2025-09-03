import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import "./SearchBar.css";

function SearchBar() {
  const [localQuery, setLocalQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [quantities, setQuantities] = useState({});
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (localQuery.length < 2) {
      setSearchResults([]);
      return;
    }

    const fetchResults = async () => {
      try {
        const res = await axios.get("http://localhost:5080/api/MenuItems");
        const filtered = res.data.filter(item =>
          item.category.toLowerCase().startsWith(localQuery.toLowerCase()) ||
          item.type.toLowerCase().startsWith(localQuery.toLowerCase())
        );

        const sectionsMap = {};
        filtered.forEach((item) => {
          if (!sectionsMap[item.category]) {
            sectionsMap[item.category] = {
              id: item.category,
              title: item.category.replace(/-/g, " "),
              categories: {}
            };
          }

          if (!sectionsMap[item.category].categories[item.type]) {
            sectionsMap[item.category].categories[item.type] = {
              name: item.type.replace(/-/g, " "),
              items: []
            };
          }

          sectionsMap[item.category].categories[item.type].items.push({
            id: item.id,
            name: item.itemName,
            price: item.price,
            description: item.description
          });
        });

        const sectionsArray = Object.values(sectionsMap).map((section) => ({
          ...section,
          categories: Object.values(section.categories)
        }));

        setSearchResults(sectionsArray);

        if (location.pathname !== "/search") {
          navigate("/search");
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchResults();
  }, [localQuery, navigate, location.pathname]);

  const increaseQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 1) + 1,
    }));
  };

  const decreaseQty = (id) => {
    setQuantities((prev) => {
      const currentQty = prev[id] || 1;
      return {
        ...prev,
        [id]: currentQty > 1 ? currentQty - 1 : 1,
      };
    });
  };

  const handleAddToCart = (item) => {
    const qty = quantities[item.id] || 1;
    const cartItem = { ...item, quantity: qty };
    navigate("/cart", { state: { cart: [cartItem] } });
  };

  return (
    <main style={{ padding: "2rem" }}>
      {/* Search Input */}
      <div className="searchbar-container" style={{ marginBottom: "2rem" }}>
        <input
          type="text"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          placeholder="Search by category or type..."
          className="searchbar-input"
        />
      </div>

      {/* Search Results */}
      {searchResults.length === 0 && localQuery.length >= 2 && (
        <p style={{ textAlign: "center" }}>No results found</p>
      )}

      {searchResults.map((section) => (
        <section key={section.id} style={{ marginBottom: "3rem" }}>
          <h2 style={{ textTransform: "capitalize" }}>{section.title}</h2>
          {section.categories.map((cat) => (
            <div key={cat.name} style={{ marginBottom: "2rem" }}>
              <h3 style={{ textTransform: "capitalize" }}>{cat.name}</h3>
              <div className="items-grid">
                {cat.items.map((item) => (
                  <div key={item.id} className="item-card">
                    <h4>{item.name}</h4>
                    {item.description && <p className="item-description">{item.description}</p>}
                    <p className="item-price">${item.price.toFixed(2)}</p>

                    <div className="item-controls">
                      <div className="quantity-controls">
                        <button onClick={() => decreaseQty(item.id)}>−</button>
                        <span>{quantities[item.id] || 1}</span>
                        <button onClick={() => increaseQty(item.id)}>+</button>
                      </div>

                      <button
                        className="addcart-btn"
                        onClick={() => handleAddToCart(item)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      ))}
    </main>
  );
}

export default SearchBar;
