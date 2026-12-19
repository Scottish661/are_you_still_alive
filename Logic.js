const $ = id => document.querySelector(id);
const h = $("#h");
async function add(){
const get = await fetch("https://the-backend.wasmer.app/add",{
method: "POST"})
const info = await get.json();
h.textContent = info.count;
}