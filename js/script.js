/* ------------------------------------------------------------------
   EDIT HERE: title and details for each painting.
   Images are looked up automatically as images/painting1.jpg,
   images/painting2.jpg ... (jpg, jpeg, png, webp all work).
------------------------------------------------------------------- */
const paintings = [
  { title: "Painting 1",  details: "Oil on canvas, size, year" },
  { title: "Painting 2",  details: "Oil on canvas, size, year" },
  { title: "Painting 3",  details: "Oil on canvas, size, year" },
  { title: "Painting 4",  details: "Oil on canvas, size, year" },
  { title: "Painting 5",  details: "Oil on canvas, size, year" },
  { title: "Painting 6",  details: "Oil on canvas, size, year" },
  { title: "Painting 7",  details: "Oil on canvas, size, year" },
  { title: "Painting 8",  details: "Oil on canvas, size, year" },
  { title: "Painting 9",  details: "Oil on canvas, size, year" },
  { title: "Painting 10", details: "Oil on canvas, size, year" }
];

// GitHub Pages is case-sensitive, so common variants are tried in turn.
const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG", "WEBP"];

const catalog = document.getElementById("catalog");
const viewer = document.getElementById("viewer");
const viewerImg = viewer.querySelector("img");
const viewerCaption = viewer.querySelector(".viewer-caption");

paintings.forEach((p, i) => {
  const n = i + 1;
  const name = "painting" + n;

  const figure = document.createElement("figure");
  figure.className = "piece";

  const frame = document.createElement("div");
  frame.className = "frame";

  const img = document.createElement("img");
  img.alt = p.title;
  img.loading = n <= 2 ? "eager" : "lazy";
  img.decoding = "async";

  let tried = 0;
  img.addEventListener("error", () => {
    tried++;
    if (tried < EXTENSIONS.length) {
      img.src = `images/${name}.${EXTENSIONS[tried]}`;
    } else {
      const ph = document.createElement("div");
      ph.className = "placeholder";
      ph.innerHTML = `<strong>${name}</strong><span>Add images/${name}.jpg</span>`;
      img.replaceWith(ph);
    }
  });
  img.addEventListener("click", () => openViewer(img, p.title));
  img.src = `images/${name}.${EXTENSIONS[0]}`;

  frame.appendChild(img);

  const caption = document.createElement("figcaption");
  caption.innerHTML = `<h2 class="title"></h2><p class="details"></p>`;
  caption.querySelector(".title").textContent = p.title;
  caption.querySelector(".details").textContent = p.details;

  figure.append(frame, caption);
  catalog.appendChild(figure);
});

function openViewer(img, title) {
  viewerImg.src = img.currentSrc || img.src;
  viewerImg.alt = title;
  viewerCaption.textContent = title;
  viewer.showModal();
}
viewer.addEventListener("click", () => viewer.close());
viewer.querySelector(".close").addEventListener("click", () => viewer.close());

document.getElementById("year").textContent = new Date().getFullYear();
