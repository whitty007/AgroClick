/* =========================================================
   cart.js — cart grouped by shop, quantity editing, and
   checkout via Razorpay.
   ---------------------------------------------------------
   Put your real Razorpay TEST key below to try real Razorpay
   Checkout (sign up free at razorpay.com → Dashboard → API
   Keys). Until you do, "Pay & Order" uses a clearly-labelled
   demo payment dialog so the site still works end-to-end.
   Real production payments ALSO need a backend to create the
   order and verify the payment signature — Razorpay docs:
   https://razorpay.com/docs/payments/server-integration/
   ========================================================= */

const RAZORPAY_KEY_ID = ""; // e.g. "rzp_test_xxxxxxxxxxxxxx" — leave blank for demo mode

function initCartPage(){
  renderCart();
  const voiceMode = new URLSearchParams(location.search).get("voice");
  const restoredVoiceOrder = voiceMode === "resume" &&
    typeof window.consumePendingVoiceOrder === "function" &&
    window.consumePendingVoiceOrder();
  if ((voiceMode === "checkout" || restoredVoiceOrder) && typeof window.beginVoiceCheckout === "function") {
    setTimeout(() => window.beginVoiceCheckout(), 350);
  }
  document.addEventListener("agroclick:langchange", renderCart);
}

function renderCart(){
  const mount = document.getElementById("cartGroups");
  const empty = document.getElementById("cartEmpty");
  const cart = DB.getCart();
  const shopIds = Object.keys(cart);

  if(shopIds.length === 0){
    mount.innerHTML = "";
    empty.style.display = "block";
    return;
  }
  empty.style.display = "none";

  mount.innerHTML = shopIds.map(shopId=>{
    const summary = getShopCheckoutSummary(shopId);
    if(!summary || !summary.lines.length) return "";
    const { shop, lines, bill } = summary;

    return `
    <div class="cart-shop-group">
      <h3>${escapeHtml(shop.name)} <span class="muted" style="font-size:.8rem;">· ${escapeHtml(shop.location)}</span></h3>
      ${lines.map(l=>`
        <div class="cart-line">
          <img src="${l.item.image}" alt="">
          <div class="name">${escapeHtml(l.item.name)}<div class="muted" style="font-size:.78rem;">₹${formatRupees(l.item.price)}${t('per_kg')}</div></div>
          <div class="qty-stepper">
            <button onclick="changeQty('${shopId}','${l.item.id}', -1)">−</button>
            <span>${l.qty}</span>
            <button ${l.item.outOfStock || (hasKnownItemQuantity(l.item) && Number(l.qty) >= Number(l.item.quantity)) ? "disabled" : ""} onclick="changeQty('${shopId}','${l.item.id}', 1)">+</button>
          </div>
          <div class="lineprice">₹${formatRupees(l.item.price*l.qty)}</div>
        </div>`).join("")}
      <div class="cart-summary-row">
        <span>${t('product_total')}</span>
        <span>₹${formatRupees(bill.productTotal)}</span>
      </div>
      <div class="cart-fee-row">
        <span>${t('convenience_fee')}</span>
        <span>₹${formatRupees(bill.convenienceFee)}</span>
      </div>
      <div class="cart-fee-row">
        <span>${t('delivery_partner_fee')}</span>
        <span>₹${formatRupees(bill.deliveryPartnerFee)}</span>
      </div>
      <div class="cart-summary-row cart-grand-total">
        <span>${t('order_total')}</span>
        <span>₹${formatRupees(bill.total)}</span>
      </div>
      <button class="btn btn-primary btn-block mt-2" onclick="payShop('${shopId}')">${t('btn_pay_order')}</button>
    </div>`;
  }).join("");
}

function getShopCheckoutSummary(shopId){
  const shop = DB.getShop(shopId);
  const shopCart = DB.getCart()[shopId];
  if(!shop || !shopCart) return null;
  const lines = Object.entries(shopCart).map(([itemId, quantity])=>{
    const item = shop.items.find(entry=>entry.id===itemId);
    return item ? { item, qty:Number(quantity) } : null;
  }).filter(Boolean);
  const subtotal = lines.reduce((sum, line)=>sum + Number(line.item.price)*line.qty, 0);
  return { shop, lines, bill:calculateOrderBill(subtotal) };
}

function formatRupees(amount){
  return Number(amount).toFixed(2);
}

function changeQty(shopId, itemId, delta){
  const cart = DB.getCart();
  const current = (cart[shopId] && cart[shopId][itemId]) || 0;
  const shop = DB.getShop(shopId);
  const item = shop && shop.items.find(entry=>entry.id===itemId);
  if(delta > 0 && item && hasKnownItemQuantity(item) && current >= Number(item.quantity)){
    toast(t('out_of_stock'), "warning");
    return;
  }
  if(!DB.setCartQty(shopId, itemId, current + delta)){
    toast(t('cart_stock_changed'), "warning");
    return;
  }
  renderCart();
}

function payShop(shopId, voiceConfirmed = false){
  const user = requireLogin("cart.html");
  if(!user) return false;

  if(getShopCartStockIssue(shopId)){
    toast(t('cart_stock_changed'), "warning");
    renderCart();
    return false;
  }
  const summary = getShopCheckoutSummary(shopId);
  if(!summary || !summary.lines.length || summary.bill.productTotal <= 0) return false;
  const { shop, bill } = summary;
  if(RAZORPAY_KEY_ID && window.Razorpay){
    try {
      const options = {
        key: RAZORPAY_KEY_ID,
        amount: Math.round(bill.total * 100),
        currency: "INR",
        name: "AgroClick",
        description: shop.name,
        handler: function(response){
          completeOrder(shopId, bill);
        },
        prefill: { contact: user.mobile, name: user.name },
        theme: { color: "#3F6B35" },
      };
      const rzp = new Razorpay(options);
      rzp.on("payment.failed", function(){
        toast(getLang()==='ta' ? "கட்டணம் தோல்வியடைந்தது" : "Payment failed", "error");
      });
      rzp.open();
      return "payment_pending";
    } catch(err) {
      console.error("Razorpay init failed:", err);
      toast(getLang()==='ta' ? "Razorpay ஏற்ற முடியவில்லை" : "Could not load payment gateway", "error");
    }
  }else{
    const label = getLang()==='ta'
      ? `பொருட்களின் தொகை ₹${formatRupees(bill.productTotal)}. வசதிக் கட்டணம் ₹${formatRupees(bill.convenienceFee)}. டெலிவரி கூட்டாளர் கட்டணம் ₹${formatRupees(bill.deliveryPartnerFee)}. மொத்தம் ₹${formatRupees(bill.total)}. ஆர்டர் செய்யவா?`
      : `Products: ₹${formatRupees(bill.productTotal)}\nConvenience fee: ₹${formatRupees(bill.convenienceFee)}\nDelivery partner fee: ₹${formatRupees(bill.deliveryPartnerFee)}\nTotal: ₹${formatRupees(bill.total)}\n\nPlace this order?`;
    if(voiceConfirmed) return completeOrder(shopId, bill, true);
    if(confirm(label)) return completeOrder(shopId, bill);
  }
  return false;
}

function completeOrder(shopId, bill, voiceConfirmed = false){
  const user = DB.getCurrentUser();
  const shop = DB.getShop(shopId);
  const cart = DB.getCart()[shopId] || {};
  if(getShopCartStockIssue(shopId)){
    toast(t('cart_stock_changed'), "warning");
    renderCart();
    return false;
  }
  const items = Object.entries(cart).map(([itemId, qty])=>{
    const item = shop.items.find(i=>i.id===itemId);
    return item ? { itemId, name:item.name, qty, price:item.price } : null;
  }).filter(Boolean);

  const order = {
    id: newId("order"),
    shopId: shop.id,
    shopName: shop.name,
    customerMobile: user.mobile,
    customerName: user.name,
    items,
    productTotal: bill.productTotal,
    convenienceFee: bill.convenienceFee,
    deliveryPartnerFee: bill.deliveryPartnerFee,
    total: bill.total,
    status: "placed",
    date: Date.now(),
  };
  DB.addOrder(order);
  DB.clearShopCart(shopId);
  if(voiceConfirmed) toast(t('order_confirmed'), "success");
  else alert(t('order_confirmed'));
  renderCart();
  renderNavbar(); // refresh so "My Orders" link appears
  return true;
}
