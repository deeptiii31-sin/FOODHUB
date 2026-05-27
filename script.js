const foods = [
{
id:1,
name:"Margherita Pizza",
price:299,
rating:4.7,
category:"Pizza",
image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000"
},
{
id:2,
name:"Veg Burger",
price:199,
rating:4.5,
category:"Burger",
image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000"
},
{
id:3,
name:"Chicken Biryani",
price:349,
rating:4.8,
category:"Biryani",
image:"https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=1000"
},
{
id:4,
name:"Cold Drink",
price:99,
rating:4.3,
category:"Drinks",
image:"https://images.unsplash.com/photo-1544145945-f90425340c7e?w=1000"
},
{
id:5,
name:"Chocolate Cake",
price:249,
rating:4.9,
category:"Dessert",
image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000"
},
{
id:6,
name:"Farmhouse Pizza",
price:399,
rating:4.8,
category:"Pizza",
image:"https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=1000"
},
{
id:7,
name:"Cheese Burger",
price:229,
rating:4.6,
category:"Burger",
image:"https://images.unsplash.com/photo-1550547660-d9450f859349?w=1000"
},
{
id:8,
name:"Double Patty Burger",
price:299,
rating:4.8,
category:"Burger",
image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000"
},
{
id:9,
name:"Chicken Burger",
price:249,
rating:4.7,
category:"Burger",
image:"https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1000"
},
{
id:10,
name:"Veg Supreme Burger",
price:199,
rating:4.5,
category:"Burger",
image:"https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=1000"
},
{
id:11,
name:"Spicy Crispy Burger",
price:269,
rating:4.8,
category:"Burger",
image:"https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=1000"
},
{
id:12,
name:"Coca Cola",
price:99,
rating:4.4,
category:"Drinks",
image:"https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=1000"
},
{
id:13,
name:"Mango Shake",
price:149,
rating:4.8,
category:"Drinks",
image:"https://images.unsplash.com/photo-1577805947697-89e18249d767?w=1000"
},
{
id:14,
name:"Cold Coffee",
price:179,
rating:4.7,
category:"Drinks",
image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1000"
},
{
id:15,
name:"Chocolate Milkshake",
price:199,
rating:4.9,
category:"Drinks",
image:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=1000"
},
{
id:16,
name:"Fresh Orange Juice",
price:129,
rating:4.6,
category:"Drinks",
image:"https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg"
},
{
id:17,
name:"Brownie",
price:149,
rating:4.8,
category:"Dessert",
image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1000"
},
{
id:18,
name:"Ice Cream Sundae",
price:179,
rating:4.9,
category:"Dessert",
image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1000"
},
{
id:19,
name:"Red Velvet Cake",
price:299,
rating:4.9,
category:"Dessert",
image:"https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg"
},
{
id:20,
name:"Donut",
price:99,
rating:4.5,
category:"Dessert",
image:"https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1000"
},
{
id:21,
name:"Cheesecake",
price:249,
rating:4.8,
category:"Dessert",
image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=1000"
},
{
id:22,
name:"Hyderabadi Biryani",
price:399,
rating:4.9,
category:"Biryani",
image:"https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=1000"
},
{
id:23,
name:"Chicken Dum Biryani",
price:449,
rating:4.8,
category:"Biryani",
image:"https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=1000"
},
{
id:24,
name:"Mutton Biryani",
price:499,
rating:4.9,
category:"Biryani",
image:"https://images.unsplash.com/photo-1642821373181-696a54913e93?w=1000"
},
{
id:25,
name:"Veg Biryani",
price:299,
rating:4.5,
category:"Biryani",
image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1000"
},
{
id:26,
name:"Paneer Biryani",
price:349,
rating:4.7,
category:"Biryani",
image:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=1000"
},
{
id:27,
name:"Pepperoni Pizza",
price:399,
rating:4.9,
category:"Pizza",
image:"https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg"
},
{
id:28,
name:"Farmhouse Pizza",
price:349,
rating:4.8,
category:"Pizza",
image:"https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg"
},
{
id:29,
name:"Veggie Delight Pizza",
price:299,
rating:4.7,
category:"Pizza",
image:"https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg"
},
{
id:30,
name:"Paneer Tikka Pizza",
price:379,
rating:4.8,
category:"Pizza",
image:"https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg"
},
{
id:31,
name:"BBQ Chicken Pizza",
price:449,
rating:4.9,
category:"Pizza",
image:"https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg"
},
{
id:32,
name:"Mexican Green Wave",
price:369,
rating:4.8,
category:"Pizza",
image:"https://images.pexels.com/photos/2619967/pexels-photo-2619967.jpeg"
},
{
id:33,
name:"Cheese Burst Pizza",
price:429,
rating:4.9,
category:"Pizza",
image:"https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg"
},
{
id:34,
name:"Chicken Supreme Pizza",
price:469,
rating:4.8,
category:"Pizza",
image:"https://images.pexels.com/photos/4109124/pexels-photo-4109124.jpeg"
},
{
id:35,
name:"Mushroom Pizza",
price:329,
rating:4.7,
category:"Pizza",
image:"https://images.pexels.com/photos/1435907/pexels-photo-1435907.jpeg"
},
{
id:36,
name:"Peri Peri Veg Pizza",
price:389,
rating:4.8,
category:"Pizza",
image:"https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg"
}

];

// ==============================
// LOCAL STORAGE
// ==============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const foodGrid = document.getElementById("foodGrid");
const cartItems = document.getElementById("cartItems");
const wishlistItems = document.getElementById("wishlistItems");

// ==============================
// DISPLAY FOODS
// ==============================

function displayFoods(data){

foodGrid.innerHTML="";

if(data.length === 0){

foodGrid.innerHTML = `
<h2 style="
text-align:center;
grid-column:1/-1;
padding:50px;
">
😔 No food found
</h2>
`;

return;
}

data.forEach(food=>{

foodGrid.innerHTML += `
<div class="food-card">

<img src="${food.image}" alt="${food.name}">

<div class="food-info">

<h3>${food.name}</h3>

<p>
<span class="rating">
⭐ ${food.rating}
</span>
</p>

<p>${food.category}</p>

<div class="price">
₹${food.price}
</div>

<div class="card-actions">

<button class="add-cart"
onclick="addToCart(${food.id})">
Add Cart
</button>

<button class="wishlist-btn"
onclick="addToWishlist(${food.id})">
❤️
</button>

</div>

</div>

</div>
`;
});

}

displayFoods(foods);
// ==============================
// TOAST MSG
// ==============================
function showToast(message){

const toast =
document.getElementById("toast");

toast.innerText = message;

toast.classList.add("show");

setTimeout(()=>{
toast.classList.remove("show");
},2500);

}


// ==============================
// CART
// ==============================

function addToCart(id){

const item = foods.find(food=>food.id===id);

const existing = cart.find(food=>food.id===id);

if(existing){

existing.qty += 1;

}else{

cart.push({
...item,
qty:1
});

}

saveCart();
showToast("🛒 Added To Cart");

}

function saveCart(){

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

updateCart();
}

function updateCart(){

document.getElementById("cartCount").innerText =
cart.reduce((total,item)=>total+item.qty,0);

cartItems.innerHTML="";

let total=0;

cart.forEach(item=>{

total += item.price * item.qty;

cartItems.innerHTML += `
<div class="cart-item">

<h4>${item.name}</h4>

<p>₹${item.price}</p>

<div class="qty-box">

<button onclick="decreaseQty(${item.id})">
-
</button>

<span>${item.qty}</span>

<button onclick="increaseQty(${item.id})">
+
</button>

</div>

</div>
`;

});

document.getElementById("cartTotal").innerText =
total;

}

function increaseQty(id){

const item = cart.find(i=>i.id===id);

item.qty++;

saveCart();

}

function decreaseQty(id){

const item = cart.find(i=>i.id===id);

if(item.qty>1){

item.qty--;

}else{

cart = cart.filter(i=>i.id!==id);

}

saveCart();

}

// ==============================
// WISHLIST
// ==============================

function addToWishlist(id){

const item = foods.find(food=>food.id===id);

const exists = wishlist.find(
food=>food.id===id
);

if(!exists){

wishlist.push(item);

localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);

updateWishlist();
showToast("❤️ Added To Wishlist");

}

}
function updateWishlist(){

    document.getElementById("wishlistCount").innerText =
    wishlist.length;

    wishlistItems.innerHTML = "";

    wishlist.forEach(item => {

        wishlistItems.innerHTML += `
        <div class="cart-item">

            <h4>${item.name}</h4>

            <p>₹${item.price}</p>

            <button onclick="removeFromWishlist(${item.id})">
                Remove
            </button>

        </div>
        `;

    });
}
function removeFromWishlist(id){

    wishlist = wishlist.filter(
        item => item.id !== id
    );

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    updateWishlist();

    showToast("❌ Removed From Wishlist");
}

// ==============================
// SEARCH
// ==============================

const searchInput =
document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("input", function(){

const searchValue =
this.value.toLowerCase().trim();

const filteredFoods =
foods.filter(food =>
food.name.toLowerCase().includes(searchValue) ||
food.category.toLowerCase().includes(searchValue)
);

displayFoods(filteredFoods);

});

}

// ==============================
// CATEGORY FILTER
// ==============================
const categories =
document.querySelectorAll(".category-card");

categories.forEach(card => {

    card.addEventListener("click", () => {

        const category = card.dataset.category;

        const filtered = foods.filter(
            food =>
            food.category.toLowerCase() ===
            category.toLowerCase()
        );

        displayFoods(filtered);

    });

});

// ==============================
// SORT
// ==============================

document
.getElementById("sortSelect")
.addEventListener("change",(e)=>{

let sorted=[...foods];

if(e.target.value==="low"){

sorted.sort(
(a,b)=>a.price-b.price
);

}

if(e.target.value==="high"){

sorted.sort(
(a,b)=>b.price-a.price
);

}

if(e.target.value==="rating"){

sorted.sort(
(a,b)=>b.rating-a.rating
);

}

displayFoods(sorted);

});

// ==============================
// CART SIDEBAR
// ==============================

const cartSidebar =
document.getElementById("cartSidebar");

const wishlistSidebar =
document.getElementById("wishlistSidebar");

const overlay =
document.getElementById("overlay");

document
.getElementById("cartBtn")
.addEventListener("click",()=>{

cartSidebar.classList.add("active");
overlay.classList.add("active");

});

document
.getElementById("wishlistBtn")
.addEventListener("click",()=>{

wishlistSidebar.classList.add("active");
overlay.classList.add("active");

});

document
.getElementById("closeCart")
.addEventListener("click",()=>{

cartSidebar.classList.remove("active");
overlay.classList.remove("active");

});

document
.getElementById("closeWishlist")
.addEventListener("click",()=>{

wishlistSidebar.classList.remove("active");
overlay.classList.remove("active");

});

overlay.addEventListener("click",()=>{

cartSidebar.classList.remove("active");
wishlistSidebar.classList.remove("active");
overlay.classList.remove("active");

});
// ==============================
// LOGIN MODAL
// ==============================

const loginModal =
document.getElementById("loginModal");

const registerModal =
document.getElementById("registerModal");

const loginBtn =
document.getElementById("loginBtn");

if(loginBtn){

    loginBtn.addEventListener("click",()=>{

        loginModal.style.display="flex";

    });

}

const closeModal =
document.querySelector(".close-modal");

if(closeModal){

    closeModal.addEventListener("click",()=>{

        loginModal.style.display="none";

    });

}

const closeRegister =
document.querySelector(".close-register");

if(closeRegister){

    closeRegister.addEventListener("click",()=>{

        registerModal.style.display="none";

    });

}

const showRegister =
document.getElementById("showRegister");

if(showRegister){

    showRegister.addEventListener("click",(e)=>{

        e.preventDefault();

        loginModal.style.display="none";
        registerModal.style.display="flex";

    });

}

// ==============================
// LOGIN
// ==============================

document
.getElementById("loginForm")
.addEventListener("submit",(e)=>{

e.preventDefault();

const name =
document.getElementById("name").value;
const email =
document.getElementById("email").value;

localStorage.setItem(
"userName",
name
);

localStorage.setItem(
"userEmail",
email
);

localStorage.setItem(
"isLoggedIn",
"true"
);

alert("Login Successful");

loginModal.style.display="none";

});

// ==============================
// INIT
// ==============================

updateCart();
updateWishlist();

// ==============================
// SCROLL ANIMATION
// ==============================

const observer =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform=
"translateY(0px)";

}

});

});

document
.querySelectorAll(
".food-card,.feature,.offer-card,.category-card"
)
.forEach(el=>{

el.style.opacity="0";
el.style.transform=
"translateY(50px)";
el.style.transition=
"all .6s ease";

observer.observe(el);

});

// ==============================
// PROFILE
// ==============================

//profile code

// PROFILE

const profileBtn =
document.getElementById("profileBtn");

const profileModal =
document.getElementById("profileModal");

const closeProfile =
document.querySelector(".close-profile");

if(profileBtn && profileModal){

    profileBtn.addEventListener("click",()=>{

        document.getElementById("profileWishlist").innerText =
        wishlist.length;

        document.getElementById("profileCart").innerText =
        cart.reduce((sum,item)=>sum+item.qty,0);

        document.getElementById("profileName").innerText =
        localStorage.getItem("userName") ||
        "Guest User";

        document.getElementById("profileEmail").innerText =
        localStorage.getItem("userEmail") ||
        "guest@example.com";

        profileModal.style.display = "flex";

    });

}

if(closeProfile){

    closeProfile.addEventListener("click",()=>{

        profileModal.style.display = "none";

    });

}
function renderWishlistPreview(){

    const wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];

    const container =
    document.getElementById("wishlistPreview");

    if(!container) return;

    container.innerHTML = "";

    if(wishlist.length === 0){
        container.innerHTML =
        "<p>No wishlist items yet ❤️</p>";
        return;
    }

    wishlist.slice(0,4).forEach(item=>{

        container.innerHTML += `
        <p>❤️ ${item.name}</p>
        `;

    });

}
renderWishlistPreview();

//======================
//Edit profile
//=======================
const editProfileBtn =
document.getElementById("editProfileBtn");

if(editProfileBtn){

    editProfileBtn.addEventListener("click",()=>{

        const newName =
        prompt("Enter Your Name");

        const newEmail =
        prompt("Enter Your Email");

        if(newName){
            localStorage.setItem("userName",newName);
        }

        if(newEmail){
            localStorage.setItem("userEmail",newEmail);
        }

        alert("Profile Updated");

    });

}

