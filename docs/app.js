const $ = (id) => document.getElementById(id),
  body = document.body,
  desk = $("desk"),
  panel = $("panel"),
  handle = $("handle");
const images = ["forest", "lake", "peak", "dune"],
  names = ["Morning mist", "Alpine lake", "High country", "Red valley"];
let index = 0,
  x = 0,
  y = 0,
  drag = null;
function select(group, index) {
  [...$(group).children].forEach((el, i) =>
    el.setAttribute("aria-pressed", i === index),
  );
}
function step(delta) {
  index = (index + 4 + delta) % 4;
  $("photo").src = images[index] + ".jpg";
  $("photo").alt = $("name").textContent = names[index];
  $("count").textContent = "0" + (index + 1) + " / 04";
}
$("prev").onclick = () => step(-1);
$("next").onclick = () => step(1);
Array.from($("scenes").children).forEach(
  (button, i) =>
    (button.onclick = () => {
      select("scenes", i);
      $("world").style.backgroundImage = "url(" + images[i + 1] + ".jpg)";
      $("scene").textContent = names[i + 1];
    }),
);
const apps = ["gallery", "notes", "timer"];
Array.from($("dock").children).forEach(
  (button, i) =>
    (button.onclick = () => {
      select("dock", i);
      apps.forEach((app, j) => ($(app).hidden = i !== j));
      $("title").textContent = button.title;
      if (i === 1) $("notes").focus();
    }),
);
let left = 1500,
  end,
  interval;
function display() {
  $("timer").querySelector("output").textContent = [
    Math.floor(left / 60),
    left % 60,
  ]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}
function pause() {
  clearInterval(interval);
  interval = null;
  $("start").textContent = left ? "Start" : "Restart";
}
$("start").onclick = () => {
  if (interval) return pause();
  if (!left) left = 1500;
  display();
  end = Date.now() + left * 1000;
  $("start").textContent = "Pause";
  interval = setInterval(() => {
    left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    display();
    if (!left) pause();
  }, 200);
};
$("reset").onclick = () => {
  left = 1500;
  pause();
  display();
};
function move(a, b) {
  body.classList.add("moved");
  const rect = desk.getBoundingClientRect(),
    l = rect.left - x,
    t = rect.top - y;
  x = Math.max(-l, Math.min(a, innerWidth - l - rect.width));
  const top = document.querySelector("header").getBoundingClientRect().bottom;
  const bottom = document.querySelector("footer").getBoundingClientRect().top;
  y = Math.max(
    Math.min(0, top - t),
    Math.min(b, Math.max(0, bottom - t - rect.height)),
  );
  desk.style.translate = x + "px " + y + "px";
}
handle.onpointerdown = (e) => {
  if (e.target.closest("button")) return;
  drag = [e.clientX - x, e.clientY - y];
  handle.setPointerCapture(e.pointerId);
};
handle.onpointermove = (e) => {
  if (drag) move(e.clientX - drag[0], e.clientY - drag[1]);
};
handle.onlostpointercapture = () => (drag = null);
handle.onkeydown = (e) => {
  if (!e.key.startsWith("Arrow")) return;
  e.preventDefault();
  move(
    x + 20 * ((e.key === "ArrowRight") - (e.key === "ArrowLeft")),
    y + 20 * ((e.key === "ArrowDown") - (e.key === "ArrowUp")),
  );
};
function center() {
  desk.style.translate = "";
  x = y = 0;
  body.classList.remove("moved");
}
window.onresize = center;
function mode(active, cinema = false) {
  center();
  body.classList.toggle("active", active);
  body.classList.toggle("cinema", cinema);
  $("exit").hidden = !active;
  $("expand").setAttribute("aria-pressed", cinema);
  window.scrollTo(0, 0);
}
$("enter").onclick = () => mode(true);
$("exit").onclick = () => mode(false);
$("expand").onclick = () => mode(true, !body.classList.contains("cinema"));
window.onkeydown = (e) => {
  if (e.key === "Escape" && !document.querySelector("dialog").open)
    mode(body.classList.contains("cinema"));
};
const dialog = document.querySelector("dialog");
function show(html) {
  $("info").innerHTML = html;
  dialog.showModal();
}
$("close").onclick = () => dialog.close();
$("guide").onclick = () =>
  show(
    "<h2>Explore Vista</h2><p>Drag the title bar or focus it and use the arrow keys. Select the square in the corner for cinema mode.</p><p>Use the dock to browse photos, jot down a temporary note or start a 25-minute focus timer. The thumbnails below change your surroundings.</p><p>On Android, pinch to select and hold the pinch to move a window. The browser simulates one window at a time.</p>",
  );
$("about").onclick = () =>
  show(
    '<h2>Vista for Android</h2><p>Vista is a redesign of <a href="https://github.com/yessGlory17/android-vision">Android Vision</a> by yessGlory17, distributed under <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPLv3</a>.</p><p>The original engine runs Android apps in VR. Vista adds a revised launcher and this browser simulation. The simulation uses sample apps and never accesses your camera.</p><p>The native app requires Android 13 or later and Shizuku to open installed apps.</p>',
  );
