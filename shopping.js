let productData = {}

fetch("shopping_database_1000.json")
.then(res=>res.json())
.then(data=>{
productData=data
})

/* clean name */

function cleanName(name){

return name
.replace(/_/g," ")
.replace(/[0-9]/g,"")
.trim()

}

/* SMART IMAGE SYSTEM */

function getProductImage(name){

let n = cleanName(name).toLowerCase()

if(n.includes("laptop")) return "images/laptop.jpg"
if(n.includes("keyboard")) return "images/keyboard.jpg"
if(n.includes("mouse")) return "images/mouse.jpg"
if(n.includes("headphone")) return "images/headphones.jpg"
if(n.includes("phone")) return "images/phone.jpg"
if(n.includes("tablet")) return "images/tablet.jpg"
if(n.includes("monitor")) return "images/monitor.jpg"
if(n.includes("hard")) return "images/harddrive.jpg"
if(n.includes("pen")) return "images/pen.jpg"
if(n.includes("organizer")) return "images/organizer.jpg"

return "images/laptop.jpg"

}

/* search */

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
let score=o.rating-(o.price/10000)
let bestScore=best.rating-(best.price/10000)

if(score>bestScore){
best=o
}
})

let maxPrice=Math.max(...options.map(o=>o.price))

options.forEach(o=>{

let percent=(o.price/maxPrice)*100

let img=getProductImage(item)

let card=document.createElement("div")

card.className="card"

card.innerHTML=`

<img class="product-img" src="${img}">

<h3>${cleanName(item)}</h3>

<h4>${o.site}</h4>

<p class="price">₹${o.price}</p>

<p>⭐ ${o.rating}</p>

<p class="discount">${o.discount}% OFF</p>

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

/* suggestions */

function showSuggestions(){

let input=document.getElementById("productInput").value.toLowerCase()

let suggestions=document.getElementById("suggestions")

suggestions.innerHTML=""

if(input.length<2)return

let matches=Object.keys(productData)
.filter(item=>item.includes(input))
.slice(0,5)

matches.forEach(m=>{

let div=document.createElement("div")

div.className="suggestion"

div.innerText=cleanName(m)

div.onclick=function(){

document.getElementById("productInput").value=m

suggestions.innerHTML=""

searchProduct()

}

suggestions.appendChild(div)

})

}