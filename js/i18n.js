/* =========================================================
   i18n.js — English / Tamil text for the whole site.
   Add data-i18n="key" to any element's text, data-i18n-ph="key"
   to an input's placeholder, and call applyI18n() after the
   page (or any new DOM you inject) is ready.
   ========================================================= */

const DICT = {
  // ---- brand / nav ----
  brand:                { en:"AgroClick", ta:"அக்ரோகிளிக்" },
  nav_login:             { en:"Login", ta:"உள்நுழைக" },
  nav_my_orders:         { en:"My Orders", ta:"எனது ஆர்டர்கள்" },
  nav_logout:            { en:"Logout", ta:"வெளியேறு" },
  choose_location:       { en:"Choose your place", ta:"உங்கள் இடத்தைத் தேர்வு செய்யவும்" },

  // ---- hero ----
  hero_eyebrow:          { en:"Direct from Tamil Nadu farms", ta:"தமிழ்நாடு பண்ணைகளில் இருந்து நேரடியாக" },
  hero_title:            { en:"Fresh from the farm, straight to your home", ta:"பண்ணையிலிருந்து புதிதாக, உங்கள் வீட்டிற்கு நேரடியாக" },
  hero_lede:             { en:"Browse nearby shops for vegetables, fruits, rice and spices, then order fresh produce for your home.", ta:"அருகிலுள்ள கடைகளில் காய்கறிகள், பழங்கள், அரிசி மற்றும் மசாலாப் பொருட்களைப் பார்த்து, உங்கள் வீட்டிற்கு ஆர்டர் செய்யுங்கள்." },
  btn_visit_shops:       { en:"Visit Shops", ta:"கடைகளுக்குச் செல்லவும்" },

  how_title:             { en:"How AgroClick works", ta:"அக்ரோகிளிக் எப்படி வேலை செய்கிறது" },
  how1_t:                { en:"Pick your place", ta:"உங்கள் இடத்தைத் தேர்வு செய்யுங்கள்" },
  how1_d:                { en:"Choose your town so we show shops closest to you first.", ta:"உங்கள் ஊரைத் தேர்ந்தெடுக்கவும், அருகிலுள்ள கடைகளை முதலில் காட்டுவோம்." },
  how2_t:                { en:"Order farm-fresh produce", ta:"பண்ணை பொருட்களை ஆர்டர் செய்யுங்கள்" },
  how2_d:                { en:"Browse shops, add items to cart, and pay securely online.", ta:"கடைகளைப் பார்வையிடவும், பொருட்களைக் கார்ட்டில் சேர்க்கவும், பாதுகாப்பாக ஆன்லைனில் பணம் செலுத்தவும்." },
  how3_t:                { en:"Track your order", ta:"உங்கள் ஆர்டரைக் கண்காணிக்கவும்" },
  how3_d:                { en:"Review your order details and status from your account.", ta:"உங்கள் கணக்கில் ஆர்டர் விவரங்களையும் நிலையையும் பார்க்கவும்." },

  // ---- login ----
  login_title:           { en:"Login to AgroClick", ta:"அக்ரோகிளிக்கில் உள்நுழையவும்" },
  login_sub:             { en:"We'll send a one-time code to verify your number.", ta:"உங்கள் எண்ணைச் சரிபார்க்க ஒரு முறை குறியீட்டை அனுப்புவோம்." },
  label_mobile:          { en:"Mobile number", ta:"மொபைல் எண்" },
  btn_send_otp:          { en:"Send OTP", ta:"OTP அனுப்பவும்" },
  otp_title:             { en:"Enter the OTP", ta:"OTP-ஐ உள்ளிடவும்" },
  otp_sub:               { en:"sent to", ta:"அனுப்பப்பட்டது" },
  btn_verify:            { en:"Verify", ta:"சரிபார்க்கவும்" },
  resend_otp:            { en:"Resend OTP", ta:"OTP-ஐ மீண்டும் அனுப்பு" },
  resend_in:             { en:"Resend in", ta:"இதில் மீண்டும் அனுப்பு" },
  ask_name_title:        { en:"What should we call you?", ta:"நாங்கள் உங்களை என்ன என்று அழைக்க வேண்டும்?" },
  ask_name_sub:          { en:"This is just for us to greet you nicely.", ta:"இது உங்களை அழகாக வரவேற்க மட்டுமே." },
  label_name:            { en:"Your name", ta:"உங்கள் பெயர்" },
  btn_continue:          { en:"Continue", ta:"தொடரவும்" },
  err_mobile:            { en:"Enter a valid 10-digit mobile number.", ta:"சரியான 10 இலக்க மொபைல் எண்ணை உள்ளிடவும்." },
  err_otp:               { en:"Incorrect OTP. Please try again.", ta:"தவறான OTP. மீண்டும் முயற்சிக்கவும்." },
  err_name:              { en:"Please tell us your name.", ta:"உங்கள் பெயரைச் சொல்லுங்கள்." },
  demo_otp_banner:       { en:"A verification code has been sent to your mobile number.", ta:"உங்கள் மொபைல் எண்ணுக்கு சரிபார்ப்புக் குறியீடு அனுப்பப்பட்டது." },

  order_status_delivered:{ en:"Delivered", ta:"வழங்கப்பட்டது" },

  // ---- shops list / detail ----
  shops_title:           { en:"Shops near you", ta:"உங்களுக்கு அருகிலுள்ள கடைகள்" },
  shops_sub:             { en:"Sorted by distance from your chosen place.", ta:"நீங்கள் தேர்ந்தெடுத்த இடத்திலிருந்து தூரத்தின் அடிப்படையில் வரிசைப்படுத்தப்பட்டுள்ளது." },
  product_search_title: { en:"Find farm products", ta:"பண்ணை பொருட்களைக் கண்டறியுங்கள்" },
  product_search_name: { en:"Product name", ta:"பொருளின் பெயர்" },
  product_search_name_ph: { en:"e.g. tomato", ta:"எ.கா. தக்காளி" },
  product_search_category: { en:"Category", ta:"வகை" },
  product_search_category_ph: { en:"e.g. vegetable", ta:"எ.கா. காய்கறி" },
  product_search_location: { en:"Location", ta:"இடம்" },
  product_search_location_ph: { en:"Town or city", ta:"ஊர் அல்லது நகரம்" },
  product_search_min_price: { en:"Minimum price (₹/kg)", ta:"குறைந்தபட்ச விலை (₹/கிலோ)" },
  product_search_max_price: { en:"Maximum price (₹/kg)", ta:"அதிகபட்ச விலை (₹/கிலோ)" },
  product_search_min_quantity: { en:"Minimum available (kg)", ta:"குறைந்தபட்ச இருப்பு (கிலோ)" },
  product_search_sort: { en:"Sort products", ta:"பொருட்களை வரிசைப்படுத்து" },
  product_search_scoring: { en:"Best match weights name 50%, category 20%, location 15%, price 10%, and quantity 5%. Listings without a stock quantity default to 10 kg.", ta:"சிறந்த பொருத்தம்: பெயர் 50%, வகை 20%, இடம் 15%, விலை 10%, அளவு 5%. இருப்பு அளவு இல்லாத பட்டியல்களுக்கு 10 கிலோ இயல்புநிலையாக வழங்கப்படும்." },
  product_results_title: { en:"Product results", ta:"பொருள் முடிவுகள்" },
  sort_relevance: { en:"Best match", ta:"சிறந்த பொருத்தம்" },
  sort_price_low: { en:"Price: low to high", ta:"விலை: குறைவிலிருந்து அதிகம்" },
  sort_price_high: { en:"Price: high to low", ta:"விலை: அதிகத்திலிருந்து குறைவு" },
  sort_name: { en:"Name", ta:"பெயர்" },
  sort_quantity: { en:"Quantity: high to low", ta:"அளவு: அதிகத்திலிருந்து குறைவு" },
  product_search_invalid_price: { en:"Minimum price cannot exceed maximum price.", ta:"குறைந்தபட்ச விலை அதிகபட்ச விலையை விட அதிகமாக இருக்கக்கூடாது." },
  product_search_invalid_number: { en:"Enter valid non-negative numbers for price and quantity filters.", ta:"விலை மற்றும் அளவு வடிகட்டிகளுக்கு சரியான நேர்மறை எண்ணை உள்ளிடவும்." },
  product_search_no_results: { en:"No available products match these filters.", ta:"இந்த வடிகட்டிகளுக்கு பொருந்தும் பொருட்கள் இல்லை." },
  product_search_count: { en:"{count} available products found.", ta:"{count} கிடைக்கும் பொருட்கள் கண்டறியப்பட்டன." },
  product_quantity_unknown: { en:"Quantity not provided", ta:"அளவு குறிப்பிடப்படவில்லை" },
  product_available: { en:"available", ta:"கிடைக்கும்" },
  available_quantity: { en:"kg available", ta:"கிலோ கிடைக்கும்" },
  product_unknown: { en:"Product", ta:"பொருள்" },
  product_price_unknown: { en:"Price not provided", ta:"விலை குறிப்பிடப்படவில்லை" },
  product_location_unknown: { en:"Location not provided", ta:"இடம் குறிப்பிடப்படவில்லை" },
  product_shop_unknown: { en:"Farm shop", ta:"பண்ணைக் கடை" },
  product_match_score: { en:"Match", ta:"பொருத்தம்" },
  score_name: { en:"name", ta:"பெயர்" },
  score_category: { en:"category", ta:"வகை" },
  score_location: { en:"location", ta:"இடம்" },
  score_price: { en:"price", ta:"விலை" },
  score_quantity: { en:"quantity", ta:"அளவு" },
  no_shops_yet:          { en:"No shops yet", ta:"இன்னும் கடைகள் இல்லை" },
  no_shops_sub:          { en:"Try another location or check back later.", ta:"வேறு இடத்தைத் தேர்ந்தெடுக்கவும் அல்லது பின்னர் மீண்டும் பார்க்கவும்." },
  btn_visit_shop:        { en:"Visit Shop", ta:"கடைக்குச் செல்லவும்" },
  btn_add_to_cart:       { en:"Add", ta:"சேர்" },
  added_label:           { en:"Added", ta:"சேர்க்கப்பட்டது" },
  out_of_stock:          { en:"Out of stock", ta:"கையிருப்பு இல்லை" },
  cart_btn:              { en:"Cart", ta:"கார்ட்" },
  reviews_title:         { en:"Customer reviews", ta:"வாடிக்கையாளர் மதிப்புரைகள்" },
  add_review_title:      { en:"Add your review", ta:"உங்கள் மதிப்புரையைச் சேர்க்கவும்" },
  label_rating:          { en:"Rating", ta:"மதிப்பீடு" },
  label_comment:         { en:"Comment", ta:"கருத்து" },
  btn_submit_review:     { en:"Submit Review", ta:"மதிப்புரையை அனுப்பவும்" },
  no_items_in_shop:      { en:"This shop hasn't added any items yet.", ta:"இந்தக் கடை இன்னும் பொருட்களைச் சேர்க்கவில்லை." },

  // ---- cart / checkout ----
  cart_title:            { en:"Your Cart", ta:"உங்கள் கார்ட்" },
  empty_cart:            { en:"Your cart is empty", ta:"உங்கள் கார்ட் காலியாக உள்ளது" },
  empty_cart_sub:        { en:"Visit a shop and add some fresh produce.", ta:"ஒரு கடைக்குச் சென்று சில புதிய பொருட்களைச் சேர்க்கவும்." },
  subtotal:              { en:"Subtotal", ta:"துணை மொத்தம்" },
  product_total:         { en:"Product total", ta:"பொருட்களின் மொத்தம்" },
  convenience_fee:       { en:"Convenience fee", ta:"வசதிக் கட்டணம்" },
  delivery_partner_fee:  { en:"Delivery partner fee", ta:"டெலிவரி கூட்டாளர் கட்டணம்" },
  btn_pay_order:         { en:"Pay & Order", ta:"பணம் செலுத்தி ஆர்டர் செய்" },
  order_confirmed:       { en:"Your order is confirmed!", ta:"உங்கள் ஆர்டர் உறுதி செய்யப்பட்டது!" },
  payment_demo_note:     { en:"Secure online payment via Razorpay.", ta:"Razorpay மூலம் பாதுகாப்பான ஆன்லைன் கட்டணம்." },

  // ---- orders ----
  orders_title:          { en:"My Orders", ta:"எனது ஆர்டர்கள்" },
  no_orders_placed:      { en:"You haven't placed any orders yet.", ta:"நீங்கள் இன்னும் எந்த ஆர்டரும் செய்யவில்லை." },
  order_status_placed:   { en:"Placed", ta:"வைக்கப்பட்டது" },
  order_total:           { en:"Total", ta:"மொத்தம்" },

  // ---- chatbot ----
  chat_title:            { en:"AgroClick Help", ta:"அக்ரோகிளிக் உதவி" },
  chat_greeting:         { en:"Vanakkam! 🌾 How can I help you today?", ta:"வணக்கம்! 🌾 இன்று நான் உங்களுக்கு எப்படி உதவலாம்?" },
  chat_placeholder:      { en:"Type your question...", ta:"உங்கள் கேள்வியை தட்டச்சு செய்யவும்..." },
  chat_q1:               { en:"How do I order?", ta:"நான் எப்படி ஆர்டர் செய்வது?" },
  chat_q2:               { en:"How do I check my orders?", ta:"எனது ஆர்டர்களை எப்படிப் பார்ப்பது?" },
  chat_q3:               { en:"Payment options", ta:"கட்டண விருப்பங்கள்" },
  chat_q4:               { en:"Delivery info", ta:"டெலிவரி தகவல்" },
  chat_fallback:         { en:"I can help you browse produce, place orders, understand payments, track delivery, and log in. Try one of the buttons above or type your question!", ta:"பொருட்களைப் பார்ப்பது, ஆர்டர் செய்வது, கட்டணம், டெலிவரி மற்றும் உள்நுழைவு பற்றி உதவ முடியும். மேலே உள்ள பொத்தான்களை முயற்சிக்கவும்!" },
  chat_language: { en:"Assistant language", ta:"உதவி மொழி" },
  chat_mic: { en:"Start voice input", ta:"குரல் உள்ளீட்டைத் தொடங்கு" },
  chat_mic_stop: { en:"Stop voice input", ta:"குரல் உள்ளீட்டை நிறுத்து" },
  chat_send: { en:"Send message", ta:"செய்தியை அனுப்பு" },
  chat_speak: { en:"Speak this response", ta:"இந்த பதிலைப் பேசு" },
  chat_speaking_stop: { en:"Stop speaking", ta:"பேசுவதை நிறுத்து" },
  chat_listening: { en:"Listening… Speak now; the recognized text can be edited before sending.", ta:"கேட்கிறது… பேசவும்; அனுப்புவதற்கு முன் உரையைத் திருத்தலாம்." },
  chat_voice_unsupported: { en:"Voice input is unavailable in this browser. You can still type your question.", ta:"இந்த உலாவியில் குரல் உள்ளீடு கிடைக்கவில்லை. உங்கள் கேள்வியைத் தட்டச்சு செய்யலாம்." },
  chat_mic_denied: { en:"Microphone access was denied. Allow microphone access in your browser settings or type your question.", ta:"மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. உலாவி அமைப்புகளில் அனுமதிக்கவும் அல்லது தட்டச்சு செய்யவும்." },
  chat_voice_error: { en:"Voice recognition stopped unexpectedly. Please try again or type your question.", ta:"குரல் அறிதல் எதிர்பாராத விதமாக நிறுத்தப்பட்டது. மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்." },
  chat_voice_empty: { en:"No speech was recognized. Please try again or type your question.", ta:"பேச்சு அறியப்படவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்." },
  chat_tamil_voice_missing: { en:"A Tamil speech voice is not available on this device. The response is still shown as text.", ta:"இந்த சாதனத்தில் தமிழ் குரல் இல்லை. பதில் உரையாகக் காட்டப்படும்." },
  chat_voice_missing: { en:"A voice for the selected language is not available on this device. The response is still shown as text.", ta:"தேர்ந்தெடுத்த மொழிக்கான குரல் இந்த சாதனத்தில் இல்லை. பதில் உரையாகக் காட்டப்படும்." },
  chat_speech_unsupported: { en:"Spoken responses are not supported by this browser.", ta:"இந்த உலாவி குரல் பதில்களை ஆதரிக்கவில்லை." },
  chat_demo_mode: { en:"Demo mode: rule-based help is active; live AI is unavailable.", ta:"டெமோ பயன்முறை: விதி அடிப்படையிலான உதவி செயல்படுகிறது; நேரடி AI கிடைக்கவில்லை." },
  chat_ai_unavailable: { en:"The AI service is temporarily unavailable. A demo response is shown instead.", ta:"AI சேவை தற்காலிகமாக கிடைக்கவில்லை. அதற்கு பதிலாக டெமோ பதில் காட்டப்படுகிறது." },
  chat_processing: { en:"Getting an answer…", ta:"பதில் தயாராகிறது…" },
  chat_error: { en:"I couldn't reach the assistant service. Please try again; you can also browse products or type a simpler question.", ta:"உதவி சேவையை அணுக முடியவில்லை. மீண்டும் முயற்சிக்கவும்; பொருட்களைத் தேடவும் அல்லது எளிய கேள்வியைத் தட்டச்சு செய்யவும்." },
  chat_product_no_matches: { en:"I couldn't find a matching available listing in the current marketplace data. Try another product name or browse Shops.", ta:"தற்போதைய சந்தைத் தரவில் பொருந்தும் இருப்புப் பட்டியலைக் கண்டறிய முடியவில்லை. வேறு பொருள் பெயரை முயற்சிக்கவும்." },
  cart_stock_changed: { en:"Stock is unavailable or unverified for this item, or the requested quantity exceeds recorded stock.", ta:"இந்தப் பொருளின் இருப்பு இல்லை அல்லது சரிபார்க்கப்படவில்லை, அல்லது கோரிய அளவு பதிவு செய்யப்பட்ட இருப்பை விட அதிகம்." },

  // ---- common ----
  cancel:                { en:"Cancel", ta:"ரத்து செய்" },
  close:                 { en:"Close", ta:"மூடு" },
  back:                  { en:"Back", ta:"பின் செல்" },
  loading:               { en:"Loading...", ta:"ஏற்றுகிறது..." },
  per_kg:                { en:"/kg", ta:"/கிலோ" },
};

function getLang(){ return DB.getLang(); }

function t(key){
  const entry = DICT[key];
  if(!entry) return key;
  return entry[getLang()] || entry.en;
}

function applyI18n(root){
  const scope = root || document;
  const lang = getLang();
  document.documentElement.setAttribute("lang", lang);
  scope.querySelectorAll("[data-i18n]").forEach(el=>{
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  scope.querySelectorAll("[data-i18n-ph]").forEach(el=>{
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
  });
}

function setLanguage(lang){
  DB.setLang(lang);
  applyI18n(document);
  document.dispatchEvent(new CustomEvent("agroclick:langchange"));
}
