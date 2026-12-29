// Screen-size demo: changes the width of the skills panel so visitors can
// see its layout respond. The layout itself is handled by CSS container queries.
const stage = document.querySelector("#stage");
const screenBox = document.querySelector("#screen");
const slider = document.querySelector("#width");
const label = document.querySelector("#width-label");
const presets = document.querySelectorAll(".presets button");

function setWidth(width) {
  slider.value = width;
  label.textContent = `${width}px`;
  screenBox.style.width = `${width}px`;

  // If the chosen screen is wider than the space available, shrink it to fit.
  screenBox.style.zoom = Math.min(1, stage.clientWidth / width);

  presets.forEach((button) => {
    button.setAttribute("aria-pressed", String(Number(button.dataset.width) === width));
  });
}

slider.addEventListener("input", () => setWidth(Number(slider.value)));
presets.forEach((button) => {
  button.addEventListener("click", () => setWidth(Number(button.dataset.width)));
});
window.addEventListener("resize", () => setWidth(Number(slider.value)));

document.querySelector("#controls").hidden = false;
setWidth(window.innerWidth < 760 ? 360 : 1080);

// On GitHub Pages the address is username.github.io, so the link to the
// source code can be worked out from it.
const { hostname } = window.location;
if (hostname.endsWith(".github.io")) {
  const username = hostname.replace(".github.io", "");
  const link = document.querySelector("#source-link");
  link.href = `https://github.com/${username}/${hostname}`;
  link.hidden = false;
}
