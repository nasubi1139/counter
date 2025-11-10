const $counter = document.getElementById("js-counter");

const button = document.getElementById("js-button").addEventListener("click", () => {
  let currentCount = parseInt($counter.textContent);
  // console.log(currentCount);
  $counter.textContent = currentCount +1;
})