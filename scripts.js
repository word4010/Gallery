const galleryItems = [
    {
        preview: "https://picsum.photos/id/1015/300/200",
        original: "https://picsum.photos/id/1015/1000/700",
        description: "Фото 1",
    },
    {
        preview: "https://picsum.photos/id/1016/300/200",
        original: "https://picsum.photos/id/1016/1000/700",
        description: "Фото 2",
    },
    {
        preview: "https://picsum.photos/id/1018/300/200",
        original: "https://picsum.photos/id/1018/1000/700",
        description: "Фото 3",
    },
];

const gallery = document.querySelector(".js-gallery");
const lightbox = document.querySelector(".js-lightbox");
const lightboxImage = document.querySelector(".lightbox__image");
const closeBtn = document.querySelector('[data-action="close-lightbox"]');
const overlay = document.querySelector(".lightbox__overlay");

const markup = galleryItems
    .map(
        item => `
      <li class="gallery__item">
        <a class="gallery__link" href="${item.original}">
          <img
            class="gallery__image"
            src="${item.preview}"
            data-source="${item.original}"
            alt="${item.description}"
          >
        </a>
      </li>
    `
    )
    .join("");

gallery.innerHTML = markup;

gallery.addEventListener("click", openModal);
closeBtn.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);

function openModal(event) {
    event.preventDefault();

    if (event.target.nodeName !== "IMG") {
        return;
    }

    lightbox.classList.add("is-open");
    lightboxImage.src = event.target.dataset.source;
    lightboxImage.alt = event.target.alt;
}

function closeModal() {
    lightbox.classList.remove("is-open");
    lightboxImage.src = "";
    lightboxImage.alt = "";
}