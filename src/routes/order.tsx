import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, ShoppingBag, Trash2, Cog } from "lucide-react";
import { useOrder, QuantityControl } from "../components/order-experience";
import { products } from "../lib/catalog";
import { linePrice, orderMessage, orderTotals, rwf } from "../lib/order";
import { whatsappUrl } from "../lib/whatsapp";

export const Route = createFileRoute("/order")({
  head: () => ({ meta: [{ title: "Review Your Order | Attestar" }, { name: "robots", content: "noindex, follow" }] }),
  component: OrderPage,
});

function OrderPage() {
  const order = useOrder();
  const [step, setStep] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);
  const totals = orderTotals(order.lines, true);
  const count = order.lines.length + order.custom.length;
  const units = order.lines.reduce((n, l) => n + l.quantity, 0) + order.custom.reduce((n, c) => n + c.quantity, 0);
  const clear = () => {
    if (!window.confirm("Clear all selected products and custom requests?")) return;
    order.lines.forEach(l => order.remove(l.productId));
    order.custom.forEach(c => order.removeCustom(c.id));
    setStep(false);
  };
  const message = orderMessage(order.lines, order.custom, name.trim(), phone.trim(), [location.trim() && `Location: ${location.trim()}`, notes.trim()].filter(Boolean).join("\n"));
  return <main className="container order-page">
    <div className="order-page-intro">
      <span className="eyebrow">YOUR ORDER</span>
      <h1>{step ? "Customer Details" : "Review Your Order"}</h1>
      <p>Review your selected generator parts and equipment before sending your request to Attestar.</p>
    </div>
    {!count ? <div className="order-page-empty"><ShoppingBag size={40}/><h2>Your order is empty</h2><p>Explore generator spare parts and equipment to start your order.</p><Link to="/products" className="button primary">Browse Products</Link></div> :
    <div className="order-page-grid">
      <section className="order-page-list" aria-label="Selected products">
        <div className="order-page-list-head"><strong>{count} selected {count === 1 ? "item" : "items"}</strong><button onClick={clear} type="button">Clear all</button></div>
        {order.lines.map(l => {
          const p = products.find(p => p.id === l.productId)!;
          const price = linePrice(p, l.quantity, true);
          return <article className="order-page-row" key={l.productId}>
            <Link to="/products/$id" params={{id:p.id}} className="order-page-thumb"><img src={p.image} alt={p.name} width={100} height={100} decoding="async"/></Link>
            <div className="order-page-info"><h2><Link to="/products/$id" params={{id:p.id}}>{p.name}</Link></h2>
              <p>{p.part && `${p.part} · `}{price ? `${rwf(price.unitPrice)} / ${price.unit}${price.status !== "confirmed" ? "" : ""}` : "Quotation required"}</p>
            </div>
            <div className="order-page-actions"><QuantityControl label={p.name} value={l.quantity} onChange={q=>order.update(p.id,q)}/>
              <strong>{price ? rwf(price.subtotal) : "Quotation required"}</strong></div>
            <button type="button" className="order-remove" aria-label={`Remove ${p.name}`} onClick={()=>order.remove(p.id)}><Trash2 size={18}/></button>
          </article>;
        })}
        {order.custom.map(c=><article className="order-page-row" key={c.id}>
          <div className="order-page-thumb"><Cog size={28}/></div><div className="order-page-info"><h2>{c.description}</h2><p>Custom part · {[c.brand,c.model,c.part].filter(Boolean).join(" · ") || "Details to confirm"}</p></div>
          <div className="order-page-actions"><QuantityControl label={c.description} value={c.quantity} onChange={q=>order.updateCustom(c.id,q)}/><strong>Quotation required</strong></div>
          <button type="button" className="order-remove" aria-label={`Remove ${c.description}`} onClick={()=>order.removeCustom(c.id)}><Trash2 size={18}/></button>
        </article>)}
        {step ? <form className="order-form order-page-form" onSubmit={e=>{e.preventDefault(); if (!name.trim() || !phone.trim()) return; window.open(whatsappUrl(message), "_blank", "noopener,noreferrer"); setSent(true);}}>
          <h2>Customer information</h2>
          <label>Full name<input required maxLength={100} value={name} onChange={e=>setName(e.target.value)}/></label>
          <label>Phone number<input required type="tel" maxLength={40} value={phone} onChange={e=>setPhone(e.target.value)}/></label>
          <label>Location (optional)<input maxLength={150} value={location} onChange={e=>setLocation(e.target.value)}/></label>
          <label>Additional notes (optional)<textarea maxLength={500} value={notes} onChange={e=>setNotes(e.target.value)}/></label>
          <button className="button primary" type="submit">Open WhatsApp <ArrowUpRight size={16}/></button>
          <p className="order-help">WhatsApp opens a draft. Send it manually to Attestar. {sent && "Your draft was opened; please send it in WhatsApp."}</p>
          <button type="button" className="order-continue" onClick={()=>setStep(false)}>Back to order review</button>
        </form> : <Link to="/products" className="order-page-back"><ArrowLeft size={16}/> Continue Shopping</Link>}
      </section>
      <aside className="order-page-summary"><h2>Order Summary</h2>
        <div><span>Selected items</span><strong>{count}</strong></div><div><span>Total units</span><strong>{units}</strong></div>
        <div><span>Product subtotal</span><strong>{rwf(totals.confirmed)}</strong></div>
        <div className="order-page-total"><span>Order total</span><strong>{rwf(totals.confirmed + totals.demonstration)}</strong></div>
        {(totals.quotationCount + order.custom.length > 0) && <p>{totals.quotationCount + order.custom.length} item types require quotation. Unpriced items are excluded from the total.</p>}
        <p>Product availability and compatibility will be confirmed by Attestar.</p>
        {!step && <button type="button" className="button primary" onClick={()=>{setStep(true); setSent(false); window.scrollTo({top:0,behavior:"smooth"});}}>Proceed to Order <ArrowUpRight size={16}/></button>}
        <Link to="/products" className="button light-outline">Continue Shopping</Link>
      </aside>
    </div>}
  </main>;
}
