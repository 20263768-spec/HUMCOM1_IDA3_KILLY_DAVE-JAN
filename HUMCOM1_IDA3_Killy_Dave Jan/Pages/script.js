const products = [
 {id:1,name:"Classic White Tee",category:"Basic",price:499,description:"Simple and comfortable cotton shirt.",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"},
 {id:2,name:"Black Essential Tee",category:"Basic",price:549,description:"A stylish black everyday T-shirt.",image:"https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=700"},
 {id:3,name:"Graphic Print Tee",category:"Graphic",price:699,description:"Unique graphic design for streetwear.",image:"https://images.unsplash.com/photo-1562157873-818bc0726f68?w=700"},
 {id:4,name:"Oversized Urban Tee",category:"Oversized",price:799,description:"Relaxed fit for everyday comfort.",image:"https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=700"},
 {id:5,name:"Premium White Tee",category:"New",price:899,description:"Premium design and comfortable fabric.",image:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=700"},
 {id:6,name:"Vintage Graphic Tee",category:"Graphic",price:749,description:"Vintage-inspired graphic shirt.",image:"https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=700"},
 {id:7,name:"Relaxed Fit Tee",category:"Oversized",price:699,description:"Modern oversized streetwear design.",image:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=700"},
 {id:8,name:"Everyday Basic Tee",category:"Basic",price:449,description:"A simple shirt for daily outfits.",image:"https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=700"},
 {id:9,name:"Hot Lips T-Shirt",category:"Graphic",price:399,description:"Soft and stylish graphic T-shirt.",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"}
];
function getCart(){try{return JSON.parse(localStorage.getItem("urbanCart")||"[]")}catch{return []}}
function saveCart(cart){localStorage.setItem("urbanCart",JSON.stringify(cart))}
function getUser(){try{return JSON.parse(localStorage.getItem("urbanUser")||"null")}catch{return null}}
function money(amount){return "₱"+Number(amount).toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2})}
function updateCartCount(){
 const el=document.getElementById("cartCount"); if(!el)return;
 el.textContent=getCart().reduce((n,item)=>n+(Number(item.quantity)||0),0);
}
function displayProducts(){
 const list=document.getElementById("productList"); if(!list)return;
 const search=(document.getElementById("search")?.value||"").toLowerCase();
 const category=document.getElementById("category")?.value||"";
 const filtered=products.filter(p=>p.name.toLowerCase().includes(search)||p.description.toLowerCase().includes(search));
 const finalList=filtered.filter(p=>!category||p.category===category);
 list.innerHTML=finalList.map(p=>`
 <article class="product">
 <img src="${p.image}" alt="${p.name}">
 <div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><p class="price">${money(p.price)}</p>
 <label for="size-${p.id}">Choose Size</label><select id="size-${p.id}"><option>S</option><option selected>M</option><option>L</option><option>XL</option></select>
 <button type="button" onclick="openProductDetails(${p.id})">VIEW DETAILS</button>
 <button type="button" style="margin-top:8px;width:100%" onclick="addToCart(${p.id},1,document.getElementById('size-${p.id}').value)">ADD TO CART</button></div></article>`).join("")||"<p>No products found.</p>";
}
function addToCart(id,quantity=1,size="M"){
 if(!getUser()){alert("Please login or register before buying.");window.location.href="account.html";return}
 const product=products.find(p=>p.id===id); if(!product)return;
 const cart=getCart(); const existing=cart.find(i=>i.id===id&&i.size===size);
 if(existing)existing.quantity+=quantity;else cart.push({id,size,quantity});
 saveCart(cart);updateCartCount();alert(product.name+" added to your cart!");
}
let selectedDetailSize="S",currentDetailProduct=null;
function openProductDetails(id){
 const p=products.find(x=>x.id===id);if(!p)return;
 currentDetailProduct=p;
 document.getElementById("detailProductName").textContent=p.name;
 document.getElementById("detailProductPrice").textContent=money(p.price);
 document.getElementById("detailProductDescription").textContent=p.description;
 document.getElementById("detailMainImage").src=p.image;
 document.getElementById("detailMainImage").alt=p.name;
 document.getElementById("detailQuantity").value=1;
 selectedDetailSize="S";
 document.querySelectorAll(".size-options button").forEach((b,i)=>b.classList.toggle("selected",i===0));
 const modal=document.getElementById("productModal");modal.classList.add("open");modal.setAttribute("aria-hidden","false");
}
function closeProductDetails(){const m=document.getElementById("productModal");if(m){m.classList.remove("open");m.setAttribute("aria-hidden","true")}}
function selectDetailSize(button){selectedDetailSize=button.textContent.trim();document.querySelectorAll(".size-options button").forEach(b=>b.classList.toggle("selected",b===button))}
function changeDetailQuantity(n){const input=document.getElementById("detailQuantity");input.value=Math.max(1,Math.min(99,(parseInt(input.value,10)||1)+n))}
function addDetailToCart(){if(currentDetailProduct)addToCart(currentDetailProduct.id,Math.max(1,Math.min(99,parseInt(document.getElementById("detailQuantity").value,10)||1)),selectedDetailSize)}
function buyDetailNow(){if(!getUser()){alert("Please login or register before buying.");window.location.href="account.html";return}addDetailToCart();if(getUser())window.location.href="cart.html"}
function displayCart(){
 const container=document.getElementById("cartItems");if(!container)return;
 const cart=getCart();let total=0;
 if(!cart.length){container.textContent="Your cart is empty.";document.getElementById("total").textContent="Total: ₱0.00";return}
 container.innerHTML=cart.map((item,index)=>{const p=products.find(x=>x.id===item.id);if(!p)return "";const subtotal=p.price*item.quantity;total+=subtotal;
 return `<div class="cart-item"><img src="${p.image}" alt="${p.name}"><div class="cart-details"><h3>${p.name}</h3><p>Size: ${item.size}</p><p>Quantity: ${item.quantity}</p><p><b>${money(subtotal)}</b></p><button onclick="removeItem(${index})">REMOVE</button></div></div>`}).join("");
 document.getElementById("total").textContent="Total: "+money(total);
}
function removeItem(index){const cart=getCart();cart.splice(index,1);saveCart(cart);displayCart();updateCartCount()}
function register(event){
 event.preventDefault();const name=document.getElementById("registerName").value.trim(),email=document.getElementById("registerEmail").value.trim(),password=document.getElementById("registerPassword").value;
 if(password.length<6){alert("Password must be at least 6 characters.");return}
 localStorage.setItem("urbanUser",JSON.stringify({name,email,password}));
 alert("Account created successfully!");event.target.reset();displayAccount();
}
function login(event){
 event.preventDefault();const email=document.getElementById("loginEmail").value.trim(),password=document.getElementById("loginPassword").value,account=getUser();
 if(account&&account.email===email&&account.password===password){alert("Login successful! Welcome to Urban Threads.");event.target.reset();displayAccount()}
 else alert("Incorrect email or password. Please register first.");
}
function displayAccount(){
 const container=document.getElementById("accountContent");if(!container)return;const account=getUser();if(!account)return;
 const safeName=String(account.name).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const safeEmail=String(account.email).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 container.innerHTML=`<div class="form-box"><h2>Welcome, ${safeName}!</h2><p>Email: ${safeEmail}</p><p class="notice">You are logged in.</p><button onclick="logout()">LOG OUT</button></div>`;
}
function logout(){localStorage.removeItem("urbanUser");alert("You have logged out.");const c=document.getElementById("accountContent");if(c)c.innerHTML=`<div class="form-box"><h2>You are logged out.</h2><p>Refresh the page to access the login and registration forms again.</p><a class="btn" href="account.html">RELOAD ACCOUNT PAGE</a></div>`;updateCartCount()}
function checkout(){
 if(!getUser()){alert("Please login before checkout.");window.location.href="account.html";return}
 const cart=getCart();if(!cart.length){alert("Your cart is empty.");return}
 if(confirm("Are you sure you want to place this demo order?")){alert("Thank you for shopping at Urban Threads! Your demo order has been placed.");saveCart([]);displayCart();updateCartCount()}
}
function sendMessage(event){event.preventDefault();alert("Thank you for contacting Urban Threads!");event.target.reset()}
document.addEventListener("DOMContentLoaded",()=>{displayProducts();updateCartCount();displayCart();displayAccount()});
