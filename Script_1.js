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
    caption: "Gentlemen of Shakes Peers"
  },
  {
    src: "assets/2023_Women.jpg",
    caption: "Ladies of Shakes Peers"
  }
],
  "2024": [
    {
      src: "assets/Palm-2024.jpg",
    },
    {
      src: "assets/Shakes_peers_sunset.jpeg",
      caption: "Shakes Peers in Sunset",
    },
    {
      src: "assets/Ladies-2024.jpg",
      caption: "Ladies of Shakes Peers",
    },
    {
      src: "assets/Men-2024.jpg",
      caption: "Gentlemen of Shakes Peers",
    },
    {
      src: "assets/2024.jpg",
      caption: "Third Year End Party at Palm's Beach Resort in Lian Batangas",
    }
  ],
  "2025": [
     {
      src: "assets/2025.jpg",
      caption: "Fourth Year End Party at Gardenri Sunset Farm in Lumban Laguna",
    },
    {
      src: "assets/SB-2025.jpeg",
      caption: "Starbucks Sta. Cruz, Laguna",
    },
    {
      src: "assets/inovejas.png",
      caption: "Inovejas Family",
    },
    {
      src: "assets/pimentel.png",
      caption: "Pimentel Family",
    },
     {
      src: "assets/Tobias Family.jpg",
      caption: "Tobias Family",
    },
     {
      src: "assets/Lyn_and_Eva.jpg",
      caption: "Lyn & Eva",
    },
     {
      src: "assets/Single Ladies.jpg",
      caption: "Single Ladies",
    },
     {
      src: "assets/Gonzales Family.jpg",
      caption: "Gonzales Family",
    },
    {
      src: "assets/Tug-of-War-2025.jpg",
    }
  ],
  "2026": [ 
    {
      src: "assets/2026.jpg",
      caption: "Fifth Year End Party at Verdeoro Resort in Biñan Laguna",
    },
     {
      src: "assets/Mafia_queens.png",
      caption: "Mafia Queens",
    },
    {
      src: "assets/Blackwood_family.jpg",
      caption: "Blackwood Family",
    },
    {
      src: "assets/Smith_family.jpg",
      caption: "Smith Family",
    },
     {
      src: "assets/Whitmore_family.jpg",
      caption: "Whitmore Family",
    },
    {
      src: "assets/Sterling_family.jpg",
      caption: "Sterling Family",
    },
    {
      src: "assets/Moretti_family.jpg",
      caption: "Moretti Family",
    },
    {
      src: "assets/Shakes-Peers-2026.jpg",
      caption: "Shakes Peers",
    },
    {
      src: "assets/Shakes-Peers-Jr-2026.jpg",
      caption: "Junior Shakes Peers",
    }
  ],
  "2027": []
};

// Replace the sample entries with real member information.
// Keep group as "peers" or "jr". Use a relative image path, e.g. "assets/members/member-name.jpg".
const members = {
  peers: [
    // { name: "Member Name", role: "Shakes Peers", image: "assets/members/member-name.jpg", bio: "Write a short introduction here." }
    {
      name: "Sally Famanila",
      role: "President & Founder",
      image: "assets/member-1.jpg",
      bio: "Utak ng grupo"
    },
     {
      name: "Camie Famanila",
      image: "assets/member-2.jpg",
      bio: "Mataray na may puso."
    },
    {
      name: "Angel Nanta",
      role: "Venue Coordinator",
      image: "assets/member-3.jpg",
      bio: "Disney Princess."
    },
    {
      name: "Liza Nanta",
      image: "assets/member-4.jpg",
      bio: "Simple at tunay."
    },{
      name: "Gha Broñola",
      image: "assets/member-5.jpg",
      bio: "Mapagmahal at maalaga."
    },
    {
      name: "Jasmin Salugta",
      image: "assets/member-6.jpg",
      bio: "Cool at easy kausap."
    },
    {
      name: "Regielyn Fajurano",
      image: "assets/member-7.jpg",
      bio: "Super sweet at napaka aktibo."
    },
    {
      name: "Cris Tobias",
      image: "assets/member-8.jpg",
      bio: "Laging antok pero game.",
      awards: ["2023 Star of the Night (Men)"]
    },
    {
      name: "Joyce Tobias",
      image: "assets/member-9.jpg",
      bio: "Game na Game."
    },
    {
      name: "Aj Tobias",
      image: "assets/member-10.jpg",
      bio: "Mabait lang pag tulog.",
      awards: ["2024 Naughty King", "2026 Masquerade King"]
    },
    {
      name: "Ronie Gonzales",
      image: "assets/member-11.jpg",
      bio: "Loverboy ng grupo."
    },
    {
      name: "Cecille Gonzales",
      image: "assets/member-12.jpg",
      bio: "Mabilis lapitan.",
      awards: ["2024 Naughty Queen", "2026 Masquerade Queen"]
    },
    {
      name: "Queenie Villareal",
      image: "assets/member-13.jpg",
      bio: "Hot at sexy."
    },{
      name: "Eva Freyra",
      image: "assets/member-14.jpg",
      bio: "Walang hamon hindi kayang lagpasan."
    },
    {
      name: "Michael Pimentel",
      image: "assets/member-15.jpg",
      bio: "Laging on the go."
    },
    {
      name: "Jhai Pimentel",
      image: "assets/member-16.jpg",
      bio: "Ina ni Mikay."
    },
    {
      name: "Reslie Inovejas",
      image: "assets/member-17.jpg",
      bio: "Matatag at disiplinado."
    },
    {
      name: "Jheng Inovejas",
      role: "Treasurer",
      image: "assets/member-18.jpg",
      bio: "Sweet at kind."
    },
    {
      name: "Jocelyn Residuo",
      image: "assets/member-19.jpg",
      bio: "Paborito ng lahat."
    },
    {
      name: "Toto Cris Nanta",
      image: "assets/member-20.jpg",
    },
    {
      name: "Jean Libanan",
      image: "assets/member-21.jpeg",
    },
    {
      name: "Junjun Libanan",
      image: "assets/member-22.jpeg",
    },
    {
      name: "Toto Freyra",
      image: "assets/member-23.jpg",
    },
    {
      name: "Anna Liza Freyra",
      image: "assets/member-24.jpg",
    },
  ],
  jr: [
    // { name: "Member Name", role: "Shakes Peers Jr.", image: "assets/members/jr-member-name.jpg", bio: "Write a short introduction here." }
    {
      name: "Vince Inovejas",
      role: "President of Junior Shakes Peers, Video Editor, Audio Operator",
      image: "assets/jr-1.jpg",
      bio: "Junior Shakes Peers President"
    },
    {
      name: "Frinze Estrella",
      role: "Vice President of Junior Shakes Peers, Video Editor",
      image: "assets/jr-2.jpg",
      bio: "Junior Shakes Peers Vice President"
    },
    {
      name: "Joshua Libanan",
      image: "assets/jr-3.jpg",
    },
    {
      name: "Angelo Nanta",
      image: "assets/jr-4.jpg",
    },
    {
      name: "Paulo Cuntapay",
      image: "assets/jr-5.jpg",
    },
    {
      name: "Tyler Pimentel",
      image: "assets/jr-6.jpg",
    },
    {
      name: "Joatham Calix Tobias",
      image: "assets/jr-7.jpg",
    },
    {
      name: "Lucas Gabriel Freyra",
      image: "assets/jr-8.jpg",
    },
    {
      name: "Sofia Miranda",
      image: "assets/jr-9.jpg",
    },
    {
      name: "Quilie Ann Cuntapay",
      image: "assets/jr-10.png",
    },
    {
      name: "Maddison Skyler Pimentel",
      image: "assets/jr-11.jpg",
    },
    {
      name: "Michaella Quartler Pimentel",
      image: "assets/jr-12.jpg",
    },
    {
      name: "Crisha Joy Tobias",
      image: "assets/jr-13.jpg",
    },
  ],
};
const yearThemes = {
  "2022": { theme: "The theme of the 2022 Year End  Party is Shining Shimmering"},
  "2023": { theme: "The theme of the 2023 Year End Party is Night Gala"},
  "2024": { theme: "The theme of the 2024 Year End Party is Naughty Christmas"}, 
  "2025": { theme: "The theme of the 2025 Year End Party is The Grand Hacienda"},
  "2026": { theme: "Masquerade Ball", description: "A Masquerade Affair: our fifth Year End Night Gala, celebrating five years of friendship." },
  "2027": { theme: "Coming soon", description: "A new chapter is waiting to unfold." }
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
  const info = yearThemes[year];
document.getElementById("gallery-theme").innerHTML = info ? `<strong>${escapeHTML(info.theme)}</strong>${escapeHTML(info.description || "")}` : "";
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
          <br><br>
          <a href="https://vincelaurenceinove-web.github.io/Shakes-Peers-2027/" target="_blank" rel="noopener" style="display:inline-block;padding:12px 24px;border:1px solid #c9a961;color:#c9a961;text-decoration:none;letter-spacing:2px">VIEW THE 2027 YEAR END PARTY ↗</a>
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
                  ${member.role ? `<span class="member-role">${escapeHTML(member.role)}</span>` : ""}
                  ${member.awards ? `<span class="award-badge" aria-hidden="true">🏆</span>` : ""}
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
      <p class="eyebrow">${escapeHTML(member.role || "A MEMBER OF THE FAMILY")}</p><h2>${escapeHTML(member.name)}</h2>
      ${(member.awards || []).map(award => `<p class="gold">🏆 ${escapeHTML(award)}</p>`).join("")}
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

// Scrollable year timeline: mouse wheel, drag, and swipe; keeps the active year in view.
(function () {
  const strip = document.querySelector(".year-tabs");
  if (!strip) return;
  strip.addEventListener("wheel", e => {
    if (strip.scrollWidth <= strip.clientWidth) return;
    const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    const atStart = strip.scrollLeft <= 0 && delta < 0;
    const atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1 && delta > 0;
    if (atStart || atEnd) return; // let the page scroll normally at the edges
    e.preventDefault();
    strip.scrollLeft += delta;
  }, { passive: false });
  let down = false, startX = 0, startLeft = 0, moved = false;
  strip.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse") return;
    down = true; moved = false; startX = e.clientX; startLeft = strip.scrollLeft;
  });
  window.addEventListener("pointermove", e => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) { moved = true; strip.classList.add("dragging"); }
    if (moved) strip.scrollLeft = startLeft - dx;
  });
  window.addEventListener("pointerup", () => { down = false; setTimeout(() => strip.classList.remove("dragging"), 0); });
  strip.addEventListener("click", e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  strip.querySelectorAll(".year-tab").forEach(tab => tab.addEventListener("click", () => {
    tab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }));
})();
