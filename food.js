let productData = {}

fetch("food_database_1000.json")
.then(res=>res.json())
.then(data=>{
productData=data
})

function cleanName(name){

return name
.replace(/_/g," ")
.replace(/[0-9]/g,"")
.trim()

}

/* SMART FOOD IMAGE SYSTEM */

function getFoodImage(name){

let n = cleanName(name).toLowerCase()

if(n.includes("burger")) return "images/burger.jpg"
if(n.includes("biryani")) return "images/biryani.jpg"
if(n.includes("pizza")) return "images/pizza.jpg"
if(n.includes("pasta")) return "images/pasta.jpg"
if(n.includes("noodle")) return "images/noodles.jpg"
if(n.includes("chicken")) return "images/friedchicken.jpg"

return "images/burger.jpg"

}

function searchProduct(){

let input=document.getElementById("productInput").value.toLowerCase()

let results=document.getElementById("results")

results.innerHTML=""

let matches=Object.keys(productData)
.filter(item=>item.includes(input))
.slice(0,6)

matches.forEach(item=>{

let options=productData[item]

let best=options[0]

options.forEach(o=>{
let score=o.rating-(o.price/100)
let bestScore=best.rating-(best.price/100)

if(score>bestScore){
best=o
}
})

let maxPrice=Math.max(...options.map(o=>o.price))

options.forEach(o=>{

let percent=(o.price/maxPrice)*100

let discount=o.discount || Math.floor(Math.random()*30+5)

let img=getFoodImage(item)

let card=document.createElement("div")

card.className="card"

card.innerHTML=`

<img class="product-img" src="${img}">

<h3>${cleanName(item)}</h3>

<h4>Restaurant</h4>

<p class="price">₹${o.price}</p>

<p>⭐ ${o.rating}</p>

<p class="discount">${discount}% OFF</p>

<div class="price-bar">
<div class="price-fill" style="width:${percent}%"></div>
</div>

`

if(o===best){
card.classList.add("best")
card.innerHTML+=`<p class="crown">👑 Best Deal</p>`
}

results.appendChild(card)

})

})

}