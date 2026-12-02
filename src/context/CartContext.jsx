import {
  createContext,
  useContext,
  useEffect,
  useReducer,
} from "react";

const CartContext = createContext(null);

// All the rules for changing the cart, in one place
function cartReducer(items, action) {
  switch (action.type) {
    case "ADD": {
      const existing = items.find(
        (item) => item.id === action.product.id
      );

      if (existing) {
        return items.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      const { id, title, price, thumbnail } = action.product;

      return [
        ...items,
        {
          id,
          title,
          price,
          thumbnail,
          quantity: 1,
        },
      ];
    }

    case "REMOVE":
      return items.filter((item) => item.id !== action.id);

    case "SET_QUANTITY":
      return items.map((item) =>
        item.id === action.id
          ? {
              ...item,
              quantity: Math.max(1, action.quantity),
            }
          : item
      );

    case "CLEAR":
      return [];

    default:
      return items;
  }
}

// Load the saved cart from localStorage
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("cart")) ?? [];
  } catch {
    return [];
  }
}

// Cart Provider
export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(
    cartReducer,
    [],
    loadCart
  );

  // Save the cart whenever it changes, so it survives a refresh
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  // Calculate total number of items in the cart
  const itemCount = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Calculate the total price of all items
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Values and functions available to other components
  const value = {
    items,
    itemCount,
    subtotal,

    addItem: (product) =>
      dispatch({ type: "ADD", product }),

    removeItem: (id) =>
      dispatch({ type: "REMOVE", id }),

    setQuantity: (id, quantity) =>
      dispatch({ type: "SET_QUANTITY", id, quantity }),

    clearCart: () =>
      dispatch({ type: "CLEAR"}),
  };
    return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook for accessing the cart
export function useCart() {
  const ctx = useContext(CartContext);

  if (!ctx) {
    throw new Error(
      "useCart must be used inside <CartProvider>"
    );
  }

  return ctx;
}