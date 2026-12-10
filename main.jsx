import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowRight, Instagram, Menu, Minus, Plus, ShoppingBag, X, MessageCircle, ChefHat, Heart, Clock3, MapPin, Trash2, Printer, Sparkles } from "lucide-react";
import { products } from "./data/products";
import "./styles.css";

const WHATSAPP_NUMBER = "919123590806";
const money = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(n || 0);

function App() {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("doven-cart") || "[]"); } catch { return []; }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [customer, setCustomer] = useState({ name: "", phone: "", date: "", address: "", notes: "" });
  const [billNo] = useState(() => `DOS-${Date.now().toString().slice(-7)}`);
  useEffect(() => localStorage.setItem("doven-cart", JSON.stringify(cart)), [cart]);

  const categories = ["All", ...new Set(products.map(p => p.category))];
  const visible = filter === "All" ? products : products.filter(p => p.category === filter);
  const cartItems = cart.map(item => ({ ...item, product: products.find(p => p.id === item.id) })).filter(x => x.product);
  const count = cart.reduce((n, x) => n + x.qty, 0);
  const total = cartItems.reduce((n, x) => n + x.product.price * x.qty, 0);
  const hasUnpriced = cartItems.some(x => !x.product.price || x.product.price <= 0);

  function add(id) {
    setCart(old => old.some(x => x.id === id)
      ? old.map(x => x.id === id ? { ...x, qty: x.qty + 1 } : x)
      : [...old, { id, qty: 1 }]);
    setCartOpen(true);
  }
  function changeQty(id, delta) {
    setCart(old => old.map(x => x.id === id ? { ...x, qty: x.qty + delta } : x).filter(x => x.qty > 0));
  }
  function remove(id) { setCart(old => old.filter(x => x.id !== id)); }

  function billText() {
    const lines = cartItems.map(x => `${x.product.name} x ${x.qty} — ${money(x.product.price * x.qty)}`);
    return [
      `D OVEN SECRET — ORDER SUMMARY`,
      `Order ID: ${billNo}`,
      `Name: ${customer.name}`,
      `Phone: ${customer.phone}`,
      `Requested date: ${customer.date || "To be confirmed"}`,
      `Delivery / pickup details: ${customer.address || "To be confirmed"}`,
      `--------------------------------`,
      ...lines,
      `--------------------------------`,
      `Total: ${money(total)}`,
      `Notes: ${customer.notes || "None"}`,
      `Please confirm availability and delivery details.`
    ].join("\\n");
  }
  function sendWhatsApp() {
    if (!cartItems.length) return alert("Please add at least one product.");
    if (!customer.name.trim() || !customer.phone.trim()) return alert("Please enter your name and phone number.");
    if (hasUnpriced) return alert("Some products still need confirmed prices. Please contact the bakery for pricing before generating the final bill.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(billText())}`, "_blank", "noopener,noreferrer");
  }
  function printBill() {
    if (!cartItems.length) return alert("Your cart is empty.");
    if (hasUnpriced) return alert("Please update product prices before printing the bill.");
    window.print();
  }

  return <div className="app">
    <div className="announcement">FRESHLY HOME-BAKED · MADE WITH LOVE IN CHENNAI</div>
    <header className="header">
      <a className="brand" href="#home" aria-label="D Oven Secret home">
        <span className="brand-mark"><img src="/images/d-oven-secret-logo.png" alt="D Oven Secret logo"/></span>
        <span><b>D OVEN SECRET</b><small>BAKED WITH LOVE</small></span>
      </a>
      <nav><a href="#home">Home</a><a href="#story">Our Story</a><a href="#shop">Shop</a><a href="#contact">Contact</a></nav>
      <button className="cart-button" onClick={() => setCartOpen(true)}><ShoppingBag size={18}/> <span>Cart</span><i>{count}</i></button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={14}/> SMALL BATCH · BIG LOVE</span>
          <h1>A little sweetness<br/><em>in every moment.</em></h1>
          <p>Brownies, cookies, biscuits and celebration cakes — freshly home-baked and thoughtfully made for your sweetest occasions.</p>
          <div className="hero-actions"><a className="btn primary" href="#shop">Explore our bakes <ArrowRight size={17}/></a><a className="text-link" href="#story">Meet our kitchen</a></div>
          <div className="hero-note"><Heart size={15} fill="currentColor"/> Made fresh. Packed with care.</div>
        </div>
        <div className="hero-image-wrap">
          <img src="/images/christmas-chocolate-cake.webp" alt="D Oven Secret decorated chocolate celebration cake"/>
          <div className="floating-note"><span>✦</span><b>Made to make<br/>you smile</b></div>
        </div>
      </section>

      <section className="promise">
        <div><span>01</span><b>Freshly baked</b><small>Made in small batches</small></div>
        <div><span>02</span><b>Made with care</b><small>Every detail matters</small></div>
        <div><span>03</span><b>Order with ease</b><small>Simple WhatsApp ordering</small></div>
      </section>

      <section className="section story" id="story">
        <div className="story-photo"><img src="/images/brownie-and-biscuits.webp" alt="Fresh brownies and piped biscuits"/></div>
        <div className="story-copy"><span className="eyebrow">A NOTE FROM OUR KITCHEN</span><h2>Homemade goodness,<br/><em>from our oven to you.</em></h2><p>D Oven Secret is a home-baking kitchen creating brownies, cookies, biscuits and special cakes for everyday treats and memorable celebrations. Each order is prepared with care and packed with love.</p><a className="text-link" href="#shop">Find your favourite bake <ArrowRight size={16}/></a></div>
      </section>

      <section className="section shop" id="shop">
        <div className="section-heading"><div><span className="eyebrow">THE GOOD STUFF</span><h2>Fresh from <em>our oven</em></h2></div><p>Choose your treats and add them to your basket. We'll confirm your order on WhatsApp.</p></div>
        <div className="filters">{categories.map(c => <button key={c} className={filter === c ? "filter active" : "filter"} onClick={() => setFilter(c)}>{c}</button>)}</div>
        <div className="product-grid">{visible.map((p, i) => <article className="product-card" key={p.id}>
          <div className="product-image"><img src={p.image} alt={p.name}/>{p.featured && <span className="tag">CUSTOMER FAVOURITE</span>}<button className="quick-add" onClick={() => add(p.id)} aria-label={`Add ${p.name}`}><Plus size={19}/></button></div>
          <div className="product-info"><span>{p.category}</span><h3>{p.name}</h3><p>{p.description}</p><div className="product-bottom"><b>{p.price > 0 ? money(p.price) : "Price on request"}</b><small>{p.unit}</small></div></div>
        </article>)}</div>
      </section>

      <section className="custom-banner">
        <div><span className="eyebrow">MADE FOR YOUR MOMENTS</span><h2>Have a special idea<br/><em>in mind?</em></h2><p>Custom cakes and celebration bakes can be discussed with our kitchen.</p><a className="btn light" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi D Oven Secret! I would like to enquire about a custom order.")}`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Enquire on WhatsApp</a></div>
        <img src="/images/heart-cake-marble.webp" alt="Heart shaped chocolate and vanilla marble cake"/>
      </section>

      <section className="section contact" id="contact">
        <div><span className="eyebrow">LET'S TALK TREATS</span><h2>We'd love to hear<br/><em>from you.</em></h2><p>For orders, custom requests and availability, send us a message.</p><div className="contact-detail"><MapPin size={18}/><span>Chennai, Tamil Nadu</span></div><div className="contact-detail"><Clock3 size={18}/><span>Order at least 3 days in advance</span></div><a className="btn primary" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi D Oven Secret! I'd like to know more about your bakes.")}`} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Chat on WhatsApp</a></div>
        <div className="contact-card"><h3>Send an enquiry</h3><p>Tell us what you're craving.</p><form onSubmit={e => { e.preventDefault(); const f = new FormData(e.currentTarget); const msg = `Hi D Oven Secret!\\nName: ${f.get("name")}\\nPhone: ${f.get("phone")}\\nEnquiry: ${f.get("message")}`; window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer"); }}>
          <label>Your name<input name="name" required placeholder="Name"/></label><label>Phone number<input name="phone" required type="tel" placeholder="Your phone number"/></label><label>Your message<textarea name="message" required rows="4" placeholder="I'd like to enquire about..."/></label><button className="btn primary full" type="submit">Send enquiry <ArrowRight size={16}/></button>
        </form></div>
      </section>
    </main>

    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark"><img src="/images/d-oven-secret-logo.png" alt="D Oven Secret logo"/></span><span><b>D OVEN SECRET</b><small>BAKED WITH LOVE</small></span></a><p>Freshly home-baked, always made with love.</p><a href="https://www.instagram.com/d_oven_secret_/" target="_blank" rel="noreferrer"><Instagram size={18}/> Instagram</a><small>© {new Date().getFullYear()} D Oven Secret. All rights reserved.</small></footer>

    {cartOpen && <div className="overlay" onMouseDown={e => { if (e.target === e.currentTarget) setCartOpen(false); }}>
      <aside className="cart-drawer">
        <div className="drawer-head"><div><span className="eyebrow">YOUR BASKET</span><h2>Order summary</h2></div><button className="icon-button" onClick={() => setCartOpen(false)}><X/></button></div>
        {cartItems.length === 0 ? <div className="empty"><ShoppingBag size={36}/><h3>Your basket is waiting</h3><p>Add something delicious from our shop.</p><button className="btn primary" onClick={() => { setCartOpen(false); document.querySelector("#shop").scrollIntoView({ behavior: "smooth" }); }}>Browse bakes</button></div> : <>
          <div className="cart-lines">{cartItems.map(({product:p, qty}) => <div className="cart-line" key={p.id}><img src={p.image} alt=""/><div className="line-info"><b>{p.name}</b><small>{p.price > 0 ? money(p.price) : "Price to be confirmed"}</small><div className="qty"><button onClick={() => changeQty(p.id, -1)}><Minus size={13}/></button><span>{qty}</span><button onClick={() => changeQty(p.id, 1)}><Plus size={13}/></button><button className="remove" onClick={() => remove(p.id)}><Trash2 size={14}/></button></div></div><b>{p.price > 0 ? money(p.price * qty) : "—"}</b></div>)}</div>
          <div className="bill" id="print-bill"><div className="bill-title"><div><b>D OVEN SECRET</b><small>ORDER SUMMARY · {billNo}</small></div><span>NOT A TAX INVOICE</span></div><label>Full name<input value={customer.name} onChange={e => setCustomer({...customer, name:e.target.value})} placeholder="Customer name"/></label><label>Phone number<input value={customer.phone} onChange={e => setCustomer({...customer, phone:e.target.value})} placeholder="Customer phone"/></label><label>Requested date<input type="date" value={customer.date} onChange={e => setCustomer({...customer, date:e.target.value})}/></label><label>Delivery / pickup details<textarea rows="2" value={customer.address} onChange={e => setCustomer({...customer, address:e.target.value})} placeholder="Address or pickup preference"/></label><label>Special instructions<input value={customer.notes} onChange={e => setCustomer({...customer, notes:e.target.value})} placeholder="Optional"/></label>
            <div className="bill-total"><span>Estimated total</span><b>{money(total)}</b></div>
            {hasUnpriced && <p className="price-warning">Some product prices are not set yet. The bakery must confirm prices before a final bill can be generated.</p>}
            <button className="btn primary full" onClick={sendWhatsApp} disabled={hasUnpriced}><MessageCircle size={17}/> Confirm & send on WhatsApp</button>
            <button className="btn outline full print-btn" onClick={printBill} disabled={hasUnpriced}><Printer size={16}/> Print order bill</button>
            <small className="bill-note">Order is confirmed only after the bakery replies. Delivery charges, availability and final amount will be confirmed on WhatsApp.</small>
          </div>
        </>}
      </aside>
    </div>}
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
