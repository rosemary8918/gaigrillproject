import React, { useState, useEffect } from "react";
import axios from "axios";
import "./MenuContent.css";

const MenuContent = () => {
  const [menuSections, setMenuSections] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart")) || []);

  // Fetch menu items from API
  useEffect(() => {
    axios
      .get("http://localhost:5080/api/MenuItems")
      .then((res) => {
        const items = res.data;
        const sectionsMap = {};

        // Group by category and type
        items.forEach((item) => {
          if (!sectionsMap[item.category]) {
            sectionsMap[item.category] = { id: item.category, title: item.category.replace(/-/g, " "), categories: {} };
          }

          if (!sectionsMap[item.category].categories[item.type]) {
            sectionsMap[item.category].categories[item.type] = { name: item.type.replace(/-/g, " "), items: [] };
          }

          sectionsMap[item.category].categories[item.type].items.push(item);
        });

        const sectionsArray = Object.values(sectionsMap).map(section => ({
          ...section,
          categories: Object.values(section.categories)
        }));

        setMenuSections(sectionsArray);
      })
      .catch(err => console.error("Failed to load menu items", err));
  }, []);

  // Quantity controls
  const increaseQty = (id) => setQuantities(prev => ({ ...prev, [id]: (prev[id] || 1) + 1 }));
  const decreaseQty = (id) => setQuantities(prev => {
    const current = prev[id] || 1;
    return { ...prev, [id]: current > 1 ? current - 1 : 1 };
  });

  // Add item to cart
  const addToCart = (item) => {
  const qty = quantities[item.id] || 1;
  const newCart = [...cart];
  const index = newCart.findIndex(i => i.id === item.id);

  if (index >= 0) {
    newCart[index].quantity += qty;
  } else {
    newCart.push({ ...item, quantity: qty });
  }

  setCart(newCart);
  localStorage.setItem("cart", JSON.stringify(newCart));

  // dispatch event to update header cart badge
  window.dispatchEvent(new Event("cartUpdated"));

  alert(`${qty} ${item.itemName} added to cart!`);
};

  if (!menuSections.length) return <p>Loading menu...</p>;

  return (
    <div className="menu-container">
      {menuSections.map((section) => (
        <div key={section.id} className="menu-section">
          <h2>{section.title}</h2>

          {section.categories.map((cat) => (
            <div key={cat.name} className="menu-category">
              <h3>{cat.name}</h3>

              <div className="menu-items-grid">
                {cat.items.map((item) => (
                  <div key={item.id} className="menu-item">
                    <h4>{item.itemName}</h4>
                    {item.description && <p className="description">{item.description}</p>}
                    <p className="price">${item.price.toFixed(2)}</p>

                    <div className="menu-item-controls">
                      <div className="quantity-controls">
                        <button onClick={() => decreaseQty(item.id)}>−</button>
                        <span>{quantities[item.id] || 1}</span>
                        <button onClick={() => increaseQty(item.id)}>+</button>
                      </div>

                      <button className="add-to-cart-btn" onClick={() => addToCart(item)}>
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default MenuContent; 