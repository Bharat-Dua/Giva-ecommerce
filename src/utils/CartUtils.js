const CARTITEMS_KEY = "cartItems";

export function getCartItems() {
  try {
    const cartItems = localStorage.getItem(CARTITEMS_KEY);
    if (!cartItems) return [];
    const parsed = JSON.parse(cartItems);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn("getCart error");
    return [];
  }
}

export function saveCartItemsInLocalStorage(cartArray) {
  try {
    localStorage.setItem(CARTITEMS_KEY, JSON.stringify(cartArray));
    const totalCount = cartArray.reduce(
      (sum, item) => sum + Number(item.quantity || 0),
      0
    );
    window.dispatchEvent(
      new CustomEvent("cartUpdated", { detail: { count: totalCount } })
    );
    return true;
  } catch (err) {
    console.error("saveCart error", err);
    return false;
  }
}

export function addToCart(product, qty = 1) {
  if (!product || typeof product.id === "undefined") {
    throw new Error("Invalid product: missing id");
  }

  const cart = getCartItems();
  const idx = cart.findIndex((item) => item.id === product.id);

  if (idx > -1) {
    cart[idx].quantity = (Number(cart[idx].quantity) || 0) + qty;
  } else {
    const item = {
      id: product.id,
      title: product.title ?? "",
      price: product.price ?? 0,
      image:
        Array.isArray(product.images) && product.images.length
          ? product.images[0]
          : null,
      quantity: qty,
    };
    cart.push(item);
  }

  const ok = saveCartItemsInLocalStorage(cart);
  if (!ok) throw new Error("Failed to save cart");

  return cart;
}

export function updateQuantity(productID, newQty) {
  const cart = getCartItems();
  const idx = cart.findIndex((item) => item.id === productID);
  if (idx === -1) return cart;
  if (newQty <= 0) {
    cart.splice(idx, 1);
  } else {
    cart[idx].quantity = Number(newQty);
  }
  saveCartItemsInLocalStorage(cart);
  return cart;
}

export function clearCart() {
  saveCartItemsInLocalStorage([]);
}

export function getCartCount() {
  return getCartItems().reduce((s, it) => s + (Number(it.quantity) || 0), 0);
}
