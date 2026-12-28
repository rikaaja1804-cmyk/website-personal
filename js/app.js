
/* ================= PENGATURAN TOKO =================
   Ganti nomorWhatsApp dengan nomor bisnis aktif, format 62... tanpa tanda +.
   Harga produk di bawah adalah contoh dan silakan disesuaikan.
*/
const nomorWhatsApp = "6283838688532";
const products = [
 {id:1,name:"Nastar Klasik",category:"Klasik",price:45000,desc:"Nastar lembut dengan selai nanas homemade.",image:"images/nastar klasik.jfif",tag:"Best seller"},
 {id:2,name:"Nastar Keju",category:"Keju",price:50000,desc:"Perpaduan gurih keju dan nanas yang nikmat.",image:"images/nastar keju.jfif",tag:"Favorit"},
 {id:3,name:"Nastar Premium",category:"Premium",price:65000,desc:"Rasa istimewa dengan pilihan kemasan premium.",image:"images/nastar premium.jfif",tag:"Premium"},
 {id:4,name:"Hampers Manis",category:"Hampers",price:120000,desc:"Paket hadiah cantik untuk orang tersayang.",image:"images/nastar hampers.jfif",tag:"Gift"},
 {id:5,name:"Paket Acara",category:"Paket",price:180000,desc:"Pilihan praktis untuk arisan dan acara keluarga.",image:"images/nastar klasik.jfif",tag:"Paket"},
 {id:6,name:"Paket Mitra",category:"Paket",price:250000,desc:"Paket khusus untuk kebutuhan reseller dan mitra.",image:"images/nastar mitra.jfif",tag:"Mitra"}
];
const money = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
const getCart = () => JSON.parse(localStorage.getItem("sweetNastarCart") || "[]");
let cart = getCart();
let activeCategory = "Semua";
let toastTimer;

function renderShell(){
 const header = document.querySelector("#site-header");
 const footer = document.querySelector("#site-footer");
 if(header) header.innerHTML = `<header><div class="container nav-wrap"><a class="brand" href="index.html"><span class="brand-mark">S</span><span>SWEET NASTAR<small>HOMEMADE WITH LOVE</small></span></a><nav class="nav-links" id="mainNav" aria-label="Navigasi utama"><a href="index.html">Beranda</a><a href="tentang.html">Tentang</a><a href="layanan.html">Produk</a><a href="galeri.html">Galeri</a><a href="kontak.html">Kontak</a></nav><div class="nav-actions"><button class="icon-btn" id="themeToggle" aria-label="Ganti tema" title="Ganti tema">☾</button><button class="icon-btn cart-open" id="openCart" aria-label="Buka keranjang">🛒 <span class="cart-count" id="cartCount">0</span></button><button class="menu-toggle" id="menuToggle" aria-label="Buka menu" aria-expanded="false">☰</button></div></div></header>`;
 if(footer) footer.innerHTML = `<footer><div class="container"><div class="footer-grid"><div><a class="brand" href="index.html"><span class="brand-mark">S</span><span>SWEET NASTAR<small>HOMEMADE WITH LOVE</small></span></a><p>Nastar homemade dengan rasa istimewa untuk momen yang lebih hangat dan berkesan.</p></div><div><h3>Jelajahi</h3><div class="footer-links"><a href="tentang.html">Tentang Kami</a><a href="layanan.html">Produk & Paket</a><a href="galeri.html">Galeri</a><a href="kontak.html">Hubungi Kami</a></div></div><div><h3>Kontak</h3><p>Kendal, Jawa Tengah<br>WhatsApp: 0838-3868-8532<br>Email: rikaaja1804@gmail.com<br>Instagram: @rrikkkaaaa</p></div></div><div class="copyright">© 2026 Sweet Nastar. rrika.</div></div></footer>`;
 const savedTheme = localStorage.getItem("sweetNastarTheme");
 if(savedTheme === "dark") document.body.classList.add("dark");
 document.querySelector("#themeToggle")?.addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("sweetNastarTheme",document.body.classList.contains("dark")?"dark":"light");});
 document.querySelector("#menuToggle")?.addEventListener("click",()=>{const nav=document.querySelector("#mainNav");const opened=nav.classList.toggle("open");document.querySelector("#menuToggle").setAttribute("aria-expanded",String(opened));});
 document.querySelector("#openCart")?.addEventListener("click",openCart);
 document.querySelectorAll("[data-close-cart]").forEach(el=>el.addEventListener("click",closeCart));
}
function renderProducts(){
 const grid=document.querySelector("#productGrid"); if(!grid)return;
 const search=(document.querySelector("#searchInput")?.value||"").toLowerCase();
 const sort=document.querySelector("#sortSelect")?.value||"featured";
 let list=products.filter(p=>(activeCategory==="Semua"||p.category===activeCategory)&&(p.name.toLowerCase().includes(search)||p.desc.toLowerCase().includes(search)));
 if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="az")list.sort((a,b)=>a.name.localeCompare(b.name));
 grid.innerHTML=list.map(p=>`<article class="product-card"><img src="${p.image}" alt="${p.name}"><div class="product-info"><div class="product-top"><h3>${p.name}</h3><span class="tag">${p.tag}</span></div><p>${p.desc}</p><span class="price">${money(p.price)}</span><div class="product-buttons"><button class="btn" data-add="${p.id}">+ Keranjang</button><button class="btn secondary" data-buy="${p.id}">Pesan</button></div></div></article>`).join("");
 document.querySelector("#emptyState")?.toggleAttribute("hidden",list.length!==0);
 grid.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(Number(b.dataset.add))));
 grid.querySelectorAll("[data-buy]").forEach(b=>b.addEventListener("click",()=>{addToCart(Number(b.dataset.buy),false);openCart();}));
}
function renderFilters(){
 const wrap=document.querySelector("#categoryFilters");if(!wrap)return;
 const categories=["Semua",...new Set(products.map(p=>p.category))];
 wrap.innerHTML=categories.map(c=>`<button class="filter ${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");
 wrap.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.category;renderFilters();renderProducts();}));
}
function saveCart(){localStorage.setItem("sweetNastarCart",JSON.stringify(cart));renderCart();}
function addToCart(id,showToast=true){const item=cart.find(i=>i.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();if(showToast)toast("Produk ditambahkan ke keranjang");}
function changeQty(id,delta){const item=cart.find(i=>i.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(i=>i.id!==id);saveCart();}
function renderCart(){
 const count=cart.reduce((s,i)=>s+i.qty,0);const countEl=document.querySelector("#cartCount");if(countEl)countEl.textContent=count;
 const list=document.querySelector("#cartItems");if(!list)return;
 if(!cart.length)list.innerHTML='<div class="cart-empty">🧺<h3>Keranjang masih kosong</h3><p>Yuk pilih nastar favoritmu.</p></div>';
 else list.innerHTML=cart.map(i=>{const p=products.find(x=>x.id===i.id);return `<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div><strong>${p.name}</strong><small>${money(p.price)} × ${i.qty}</small><div class="qty"><button data-dec="${p.id}" aria-label="Kurangi jumlah">−</button><span>${i.qty}</span><button data-inc="${p.id}" aria-label="Tambah jumlah">+</button></div></div><button class="remove" data-remove="${p.id}" aria-label="Hapus ${p.name}">Hapus</button></div>`}).join("");
 const total=cart.reduce((s,i)=>s+products.find(p=>p.id===i.id).price*i.qty,0);const totalEl=document.querySelector("#cartTotal");if(totalEl)totalEl.textContent=money(total);
 list.querySelectorAll("[data-dec]").forEach(b=>b.addEventListener("click",()=>changeQty(Number(b.dataset.dec),-1)));
 list.querySelectorAll("[data-inc]").forEach(b=>b.addEventListener("click",()=>changeQty(Number(b.dataset.inc),1)));
 list.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{cart=cart.filter(i=>i.id!==Number(b.dataset.remove));saveCart();}));
}
function openCart(){document.querySelector("#cartLayer")?.classList.add("open");document.querySelector("#cartLayer")?.setAttribute("aria-hidden","false");}
function closeCart(){document.querySelector("#cartLayer")?.classList.remove("open");document.querySelector("#cartLayer")?.setAttribute("aria-hidden","true");}
function toast(message){const el=document.querySelector("#toast");if(!el)return;el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2200);}
function checkout(){
 if(!cart.length){toast("Keranjang masih kosong");return;}
 const lines=cart.map(i=>{const p=products.find(x=>x.id===i.id);return `• ${p.name} (${i.qty} x ${money(p.price)})`});
 const total=cart.reduce((s,i)=>s+products.find(p=>p.id===i.id).price*i.qty,0);
 const message=`Halo Sweet Nastar, saya ingin memesan:%0A${encodeURIComponent(lines.join("\\n"))}%0A%0ATotal: ${encodeURIComponent(money(total))}%0AMohon info ketersediaan dan pengirimannya.`;
 window.open(`https://wa.me/${nomorWhatsApp}?text=${message}`,"_blank","noopener");
}
function init(){
 renderShell();renderFilters();renderProducts();renderCart();
 document.querySelector("#searchInput")?.addEventListener("input",renderProducts);
 document.querySelector("#sortSelect")?.addEventListener("change",renderProducts);
 document.querySelector("#checkoutBtn")?.addEventListener("click",checkout);
 document.querySelector("#contactForm")?.addEventListener("submit",e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;const d=new FormData(e.currentTarget);const msg=`Halo Sweet Nastar!\\nNama: ${d.get("nama")}\\nEmail: ${d.get("email")}\\nPesan: ${d.get("pesan")}`;window.open(`https://wa.me/${nomorWhatsApp}?text=${encodeURIComponent(msg)}`,"_blank","noopener");});
 // Tandai menu halaman aktif.
 const current=location.pathname.split("/").pop()||"index.html";document.querySelectorAll("#mainNav a").forEach(a=>{if(a.getAttribute("href")===current)a.classList.add("active");});
}
document.addEventListener("DOMContentLoaded",init);
