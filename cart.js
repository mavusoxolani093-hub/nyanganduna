/* Cart logic backed by localStorage. */

const CART_KEY = "sn_cart";

const getCart = () => {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    } catch {
        return [];
    }
};

const saveCart = (items) => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    document.dispatchEvent(new CustomEvent("cart:change", { detail: items }));
};

const addToCart = (productId, qty = 1) => {
    const items = getCart();
    const existing = items.find((i) => i.id === productId);
    if (existing) {
        existing.qty += qty;
    } else {
        items.push({ id: productId, qty });
    }
    saveCart(items);
    return items;
};

const removeFromCart = (productId) => {
    const items = getCart().filter((i) => i.id !== productId);
    saveCart(items);
    return items;
};

const updateCartQty = (productId, qty) => {
    const items = getCart();
    const item = items.find((i) => i.id === productId);
    if (!item) return items;
    item.qty = Math.max(1, qty);
    saveCart(items);
    return items;
};

const clearCart = () => {
    saveCart([]);
};

const getCartCount = () =>
    getCart().reduce((sum, i) => sum + i.qty, 0);

const getCartTotal = () => {
    if (typeof PRODUCTS === "undefined") return 0;
    return getCart().reduce((sum, i) => {
        const p = PRODUCTS.find((x) => x.id === i.id);
        return p ? sum + p.price * i.qty : sum;
    }, 0);
};

/* Update the cart count badge in the header. */
const updateCartBadge = () => {
    const badge = document.querySelector(".cart-badge");
    if (!badge) return;
    const count = getCartCount();
    badge.textContent = count;
    badge.classList.toggle("has-items", count > 0);
};

/* Cart-add toast (uses .toast in the page). */
const showCartToast = (message) => {
    const toast = document.querySelector(".toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showCartToast._t);
    showCartToast._t = setTimeout(() => toast.classList.remove("show"), 2400);
};

document.addEventListener("DOMContentLoaded", updateCartBadge);
document.addEventListener("cart:change", () => {
    updateCartBadge();
    // Small bounce animation on the cart icon
    const cartBtn = document.querySelector(".cart-btn");
    if (cartBtn) {
        cartBtn.classList.remove("bump");
        // Force reflow then re-add the class
        void cartBtn.offsetWidth;
        cartBtn.classList.add("bump");
    }
});
