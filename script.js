const previewText = document.getElementById("previewText");
const previewOutput = document.getElementById("previewOutput");
const fontSize = document.getElementById("fontSize");
const fontSizeValue = document.getElementById("fontSizeValue");
const fontStatus = document.getElementById("fontStatus");

function updatePreview() {
  previewOutput.textContent = previewText.value || "Your text will appear here.";
}
previewText.addEventListener("input", updatePreview);
fontSize.addEventListener("input", () => {
  previewOutput.style.fontSize = `${fontSize.value}px`;
  fontSizeValue.value = fontSize.value;
});
document.getElementById("resetPreview").addEventListener("click", () => {
  previewText.value = "The quick brown fox jumps over the lazy dog.";
  fontSize.value = 56;
  fontSizeValue.value = "56";
  previewOutput.style.fontSize = "56px";
  updatePreview();
});
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Enable the download only when the real font file has been placed in assets/fonts.
fetch("assets/fonts/AbdulBasithFont.ttf", { method: "HEAD" })
  .then(response => {
    if (response.ok) {
      const button = document.getElementById("downloadButton");
      button.href = "assets/fonts/AbdulBasithFont.ttf";
      button.download = "AbdulBasithFont.ttf";
      button.textContent = "Download TTF ↓";
      button.classList.remove("button-disabled");
      button.classList.add("button-primary");
      button.removeAttribute("aria-disabled");
      fontStatus.textContent = "Abdul Basith Font file detected. The preview is ready to use it.";
    }
  })
  .catch(() => {
    fontStatus.textContent = "Preview currently uses a system fallback. Add your TTF file to activate Abdul Basith Font.";
  });
