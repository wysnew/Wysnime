const toggleBtn = document.getElementById("themeToggle");
const body = document.body;
const videoPlayer = document.getElementById("animeVideo");
const playlistItems = document.querySelectorAll(".playlist li");

// cek mode tersimpan
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  toggleBtn.textContent = "☀️ Mode Terang";
}

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    toggleBtn.textContent = "☀️ Mode Terang";
    localStorage.setItem("theme", "dark");
  } else {
    toggleBtn.textContent = "🌙 Mode Malam";
    localStorage.setItem("theme", "light");
  }
});

// ganti video saat klik playlist
playlistItems.forEach(item => {
  item.addEventListener("click", () => {
    const src = item.getAttribute("data-src");
    videoPlayer.querySelector("source").setAttribute("src", src);
    videoPlayer.load();
    videoPlayer.play();
  });
});
