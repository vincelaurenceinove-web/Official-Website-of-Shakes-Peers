/*
  SHAKES PEERS WEBSITE CONTENT
  1) Add photos into assets/photos/YEAR/
  2) Add each photo's filename, caption and alt text to the matching year below.
  3) Add member portraits into assets/members/ and update the member lists.
*/
const memories = {
  "2022": [
    // Example: { src: "assets/photos/2022/first-gathering.jpg", caption: "The beginning", alt: "Shakes Peers first gathering" }
    {
      src: "assets/2022.jpg",
      caption: "First Year End Party at Metroville",
    }
  ],
"2023": [
  {
    src: "assets/2023_Men.jpg",
    caption: "Second Year End Party - Men"
  },
  {
    src: "assets/2023_Women.jpg",
    caption: "Second Year End Party - Women"
  }
],
  "2024": [
    {
      src: "assets/2024.jpg",
      caption: "Third Year End Party at Palm's Beach Resort in Lian Batangas",
    }
  ],
  "2025": [
     {
      src: "assets/2025.jpg",
      caption: "Fourth Year End Party at Gardenri Sunset Farm in Lumban Laguna",
    }
  ],
  "2026": [ {
      src: "assets/2026.jpg",
      caption: "Fifth Year End Party at Palm's Beach Resort in Verdeoro Resort in Biñan Laguna",
    }],
  "2027": []
};

// Replace the sample entries with real member information.
// Keep group as "peers" or "jr". Use a relative image path, e.g. "assets/members/member-name.jpg".
const members = {
  peers: [
    // { name: "Member Name", role: "Shakes Peers", image: "assets/members/member-name.jpg", bio: "Write a short introduction here." }
  ],
  jr: [
    // { name: "Member Name", role: "Shakes Peers Jr.", image: "assets/members/jr-member-name.jpg", bio: "Write a short introduction here." }
  ]
};

const gallery = document.getElementById("gallery-grid");
const yearLabel = document.getElementById("gallery-year-label");
const galleryCount = document.getElementById("gallery-count");
let activeYear = "2022";
let activeImages = [];
let activeImageIndex = 0;

function renderGallery(year) {
  activeYear = year;
  activeImages = memories[year] || [];
  document.querySelectorAll(".year-tab").forEach(btn => {
    const selected = btn.dataset.year === year;
    btn.classList.toggle("active", selected);
    btn.setAttribute("aria-selected", String(selected));
  });
  yearLabel.textContent = `THE ${year} COLLECTION`;
  galleryCount.textContent = activeImages.length ? `${activeImages.length} PHOTOGRAPH${activeImages.length === 1 ? "" : "S"}` : "COLLECTION IN PROGRESS";
  
if (!activeImages.length) {
  if (year === "2027") {
    galleryCount.textContent = "COMING SOON";
    gallery.innerHTML = `
      <div class="gallery-empty">
        <div>
          <strong>2027: Coming soon...</strong>
          A new chapter of Shakes Peers is waiting to unfold.
          More memories are on their way.
        </div>
      </div>`;
  } else {
    galleryCount.textContent = "COLLECTION IN PROGRESS";
    gallery.innerHTML = `
      <div class="gallery-empty">
        <div>
          <strong>${year}: A chapter waiting to be filled.</strong>
          Add your Shakes Peers photographs to the
          <code>assets/photos/${year}/</code> folder,
          then list them in <code>script.js</code>.
        </div>
      </div>`;
  }
  return;
}

  gallery.innerHTML = activeImages.map((photo, index) => `
    <article class="gallery-card" data-index="${index}" tabindex="0" role="button" aria-label="View ${escapeHTML(photo.caption || "memory")}">
      <img src="${escapeAttr(photo.src)}" alt="${escapeAttr(photo.alt || photo.caption || "Shakes Peers memory")}" loading="lazy">
      <span class="photo-caption">${escapeHTML(photo.caption || year)}</span>
    </article>`).join("");
  gallery.querySelectorAll(".gallery-card").forEach(card => {
    const open = () => openLightbox(Number(card.dataset.index));
    card.addEventListener("click", open);
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
}

function renderMembers(group) {
  document.querySelectorAll(".group-tab").forEach(btn => {
    const selected = btn.dataset.group === group;
    btn.classList.toggle("active", selected);
    btn.setAttribute("aria-selected", String(selected));
  });
  const list = members[group] || [];
  const grid = document.getElementById("member-grid");
  if (!list.length) {
    grid.innerHTML = `<div class="gallery-empty" style="grid-column:1/-1"><div><strong>${group === "peers" ? "Shakes Peers" : "Shakes Peers Jr."}</strong>Member profiles will appear here. Add names, portraits, and introductions in <code>script.js</code>.</div></div>`;
    return;
  }
  grid.innerHTML = list.map((member, index) => `
    <article class="member-card" data-index="${index}" tabindex="0" role="button" aria-label="View ${escapeAttr(member.name)} profile">
      <div class="member-photo">${member.image ? `<img src="${escapeAttr(member.image)}" alt="${escapeAttr(member.name)}" loading="lazy">` : `<div class="photo-placeholder">${escapeHTML(initials(member.name))}</div>`}</div>
      <div class="member-info"><h3>${escapeHTML(member.name)}</h3><p>${escapeHTML(member.role || (group === "peers" ? "SHAKES PEERS" : "SHAKES PEERS JR."))}</p></div>
    </article>`).join("");
  grid.querySelectorAll(".member-card").forEach(card => {
    const open = () => openProfile(list[Number(card.dataset.index)]);
    card.addEventListener("click", open);
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
}

function initials(name) {
  return (name || "SP").split(/\s+/).slice(0,2).map(word => word[0] || "").join("").toUpperCase();
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function escapeAttr(value) { return escapeHTML(value); }

const lightbox = document.getElementById("lightbox");
function openLightbox(index) {
  activeImageIndex = index;
  const photo = activeImages[index];
  if (!photo) return;
  document.getElementById("lightbox-image").src = photo.src;
  document.getElementById("lightbox-image").alt = photo.alt || photo.caption || "Shakes Peers memory";
  document.getElementById("lightbox-caption").textContent = photo.caption || activeYear;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}
function moveLightbox(direction) {
  if (!activeImages.length) return;
  openLightbox((activeImageIndex + direction + activeImages.length) % activeImages.length);
}
document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
document.querySelector(".lightbox-prev").addEventListener("click", () => moveLightbox(-1));
document.querySelector(".lightbox-next").addEventListener("click", () => moveLightbox(1));

function openProfile(member) {
  const image = member.image
    ? `<img src="${escapeAttr(member.image)}" alt="${escapeAttr(member.name)}">`
    : `<div class="profile-placeholder">${escapeHTML(initials(member.name))}</div>`;
  document.getElementById("profile-content").innerHTML = `
    <div class="profile-panel">${image}<div class="profile-details">
      <p class="eyebrow">A MEMBER OF THE FAMILY</p><h2>${escapeHTML(member.name)}</h2>
      <p class="gold">${escapeHTML(member.role || "SHAKES PEERS")}</p>
      <p>${escapeHTML(member.bio || "A valued part of the Shakes Peers family. Add a personal introduction in script.js.")}</p>
    </div></div>`;
  const modal = document.getElementById("profile-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}
function closeProfile() {
  const modal = document.getElementById("profile-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}
document.querySelector(".profile-close").addEventListener("click", closeProfile);

document.querySelectorAll(".year-tab").forEach(btn => btn.addEventListener("click", () => renderGallery(btn.dataset.year)));
document.querySelectorAll(".group-tab").forEach(btn => btn.addEventListener("click", () => renderMembers(btn.dataset.group)));

document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeLightbox(); closeProfile(); }
  if (lightbox.classList.contains("open") && e.key === "ArrowRight") moveLightbox(1);
  if (lightbox.classList.contains("open") && e.key === "ArrowLeft") moveLightbox(-1);
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("current-year").textContent = new Date().getFullYear();
renderGallery("2022");
renderMembers("peers");
