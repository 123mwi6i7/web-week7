let clickCount = 0;

function calculateArea(width, height) {
  return width * height;
}
function incrementClicks() {
  let localCount = 1;
  clickCount += localCount;
  return clickCount;
}
function updateMessage(message) {
  document.getElementById("message").textContent = message;
}
document.getElementById("animateBtn").addEventListener("click", function() {
  let box = document.getElementById("box");
  let clicks = incrementClicks();
  updateMessage("Box animated! Clicks: " + clicks)
  box.classList.toggle("animate");
  box.classList.toggle("bouncing");
});
document.getElementById("calcBtn").addEventListener("click", function() {
  let area = calculateArea(5, 10);
  document.getElementById("areaResult").textContent = "Area = " + area;
});
