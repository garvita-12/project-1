const noBtn = document.querySelector(".btn-2");
const area = document.querySelector(".button");

noBtn.addEventListener("mouseenter", () => {
  const areaWidth = area.clientWidth;
  const areaHeight = area.clientHeight;

  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;

  const x = Math.random() * (areaWidth - btnWidth);
  const y = Math.random() * (areaHeight - btnHeight);

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});
