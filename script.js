const img = document.getElementById("myImage");
const button = document.getElementById("myButton");

button.addEventListener("click", function() {
  img.style.transition = "transform 1s ease";
  img.style.transform = "rotate(360deg)";
  setTimeout(() => {
    img.style.transform = "rotate(0deg)";
  }, 1000);
});
