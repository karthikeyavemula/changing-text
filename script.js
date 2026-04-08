var text1 = document.querySelector("#text1");
var btn1 = document.querySelector("#btn1");

btn1.addEventListener("click", function() {
  text1.textContent = "success is the key";
  text1.style.color = "white";
  text1.style.backgroundColor = "red";
});

var text2 = document.querySelector("#text2");
var btn2 = document.querySelector("#btn2");

btn2.addEventListener("click", function() {
  text2.textContent = "someting is better than nothing"; 
  text2.style.color = "white";
  text2.style.backgroundColor = "green";
});