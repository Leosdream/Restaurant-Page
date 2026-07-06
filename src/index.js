import imageRes from "./images.jpeg";
import createPageMenu from "./menuTab.js";
import createPageAbout from "./aboutTab.js";

const content = document.querySelector("#content");

function createPageHome(){
const image = document.createElement("img");
image.src = imageRes;
const title= document.createElement("h1")
title.textContent="Welcome to The Golden Palette";
const p1= document.createElement("p");
p1.textContent="At The Golden Palette, we believe that dining is not merely an act of consumption—it is a sensory journey. Nestled in the heart of the culinary district, our kitchen blends time-honored traditional techniques with cutting-edge modern culinary artistry. Every single ingredient that enters our kitchen is sourced locally from sustainable organic farms, ensuring a farm-to-table freshness that transforms simple meals into unforgettable masterpieces. ";
const p2= document.createElement("p");
p2.textContent= "Whether you are looking for an intimate candlelit dinner or celebrating a momentous milestone with loved ones, our doors are open to provide an atmosphere of uncompromised luxury and warm hospitality. Join us, and discover where passion meets the plate.";
content.appendChild(title);
content.appendChild(image);
content.appendChild(p1);
content.appendChild(p2);}

const menu=document.querySelector("#menu")
menu.addEventListener("click", function (e) {
    // e.target.disabled = true;
  content.innerHTML = "";
  createPageMenu();
});

const home=document.querySelector("#home")
home.addEventListener("click", function (e) {
  // e.target.disabled = true;
content.innerHTML = "";
createPageHome();});

const about=document.querySelector("#about")
about.addEventListener("click", function (e) {
  // e.target.disabled = true;
content.innerHTML = "";
createPageAbout();});


createPageHome();

export default content;