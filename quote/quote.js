let quotes = [
  "Believe in yourself",
  "Never give up",
  "Dream big",
  "Stay positive",
  "Work hard in silence",
  "Success takes time",
  "Be your own hero",
  "No pain, no gain"
];

let btn = document.getElementById("button");

btn.onclick = function () {
  let i = Math.floor(Math.random() * quotes.length);
  document.getElementById("quoteBox").innerText = quotes[i];
};