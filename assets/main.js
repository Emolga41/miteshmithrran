// Competition record
// [year, name, level, venue, award, category]
// categories: code = Olympiads & coding, inv = Invention & impact, sch = Academic, ath = Sport
const RECORD = [
  [2026, "International Future Scientists Conference (IFSC)", "International", "UKM, Bangi, Selangor", "Silver", "inv"],
  [2026, "AXIOM Mathematics Competition", "National", "Sunway University, Selangor", "2nd Runner-Up, RM300", "sch"],
  [2026, "NASA Space Apps Challenge", "National", "Kuala Lumpur, Malaysia", "Silver", "code"],
  [2026, "World Sustainable Development Goals Challenge", "International", "Online", "Gold", "inv"],
  [2026, "World Innovation in STEM Competition", "International", "Online", "Silver", "inv"],
  [2026, "Young Inventors Competition", "International", "Online", "Bronze", "inv"],
  [2026, "Malaysian Computing Challenge", "National", "Online", "Bronze", "code"],
  [2026, "Malaysian Brain Bee Challenge", "National", "Online", "Second-Semi Finalist", "sch"],
  [2026, "redONE Selangor State Closed Squash", "State", "Selangor, Malaysia", "Top 32", "ath"],
  [2026, "International Science Technology Engineering Competition (ISTEC)", "International", "Bali, Indonesia", "Gold, Grand Award", "inv"],
  [2026, "South East Asia Computer Science Olympiad, International Round", "International", "Tagaytay, Philippines", "Diamond, Top Scorer", "code"],
  [2026, "South East Asia Computer Science Olympiad, National Round", "National", "Online", "Diamond", "code"],
  [2026, "MILO SRAM National Junior Squash Championship", "National", "Selangor, Malaysia", "", "ath"],
  [2026, "MSSS Skuasy", "State", "Selangor, Malaysia", "", "ath"],
  [2026, "MSSD Merentas Desa", "District", "Selangor, Malaysia", "", "ath"],

  [2025, "South East Asia Computer Science Olympiad, International Round", "International", "Incheon, South Korea", "Gold, Top Scorer", "code"],
  [2025, "Virtual Innovation Competition", "International", "Online", "Gold", "inv"],
  [2025, "Borneo International Innovation Creativity Competition", "International", "Online", "Silver", "inv"],
  [2025, "Young Technopreneurs Challenge", "International", "Online", "", "inv"],
  [2025, "Digital Innovators Programme Open Day", "School", "PERMATA@Pintar, UKM", "1st Place", "inv"],
  [2025, "Young Innovators Challenge", "State", "Negeri Sembilan, Malaysia", "Silver", "inv"],
  [2025, "Coolest Projects Malaysia", "National", "Penang, Malaysia", "3rd Place, RM400", "code"],
  [2025, "South East Asia Computer Science Olympiad, National Round", "National", "Online", "Diamond", "code"],
  [2025, "MSSS Skuasy", "State", "Selangor, Malaysia", "", "ath"],
  [2025, "MSSD Bola Keranjang", "District", "Selangor, Malaysia", "", "ath"],
  [2025, "MSSD Merentas Desa", "District", "Selangor, Malaysia", "", "ath"],

  [2024, "Young Inventors Competition", "International", "Online", "Silver, RM1000", "inv"],
  [2024, "International Invention, Innovation & Design Competition (I3DC)", "International", "Online", "Silver", "inv"],
  [2024, "International Scratch Olympiad", "International", "Online", "Top 10", "code"],
  [2024, "EDUtech Asia", "International", "Singapore", "", "inv"],
  [2024, "REDtone 16th KL Junior Open", "International", "Selangor, Malaysia", "", "ath"],
  [2024, "Coolest Projects Malaysia", "National", "Penang, Malaysia", "Best Presenter, RM300", "code"],
  [2024, "National Scratch Olympiad", "National", "Online", "Gold", "code"],
  [2024, "Kancil Science Competition", "National", "Selangor, Malaysia", "Honourable Mention", "sch"],
  [2024, "Beaver Computational Thinking Competition", "National", "Online", "Honourable Mention", "code"],
  [2024, "Kangaroo Mathematics Competition", "National", "Selangor, Malaysia", "Honourable Mention", "sch"],
  [2024, "Bugcrusher Junior Coding Hackathon", "National", "Online", "Semi-finalist", "code"],
  [2024, "Cyber Run 2.0", "National", "Negeri Sembilan, Malaysia", "", "code"],
  [2024, "UCSI Hackathon", "National", "Selangor, Malaysia", "", "code"],
  [2024, "10th Essay Writing Competition", "National", "Online", "", "sch"],
  [2024, "Kijang Economics Competition", "National", "Online", "", "sch"],
  [2024, "WCE SRAM National Junior Championship", "National", "Selangor, Malaysia", "", "ath"],
  [2024, "REDONE Selangor State Closed", "State", "Selangor, Malaysia", "", "ath"],
  [2024, "MSSS Skuasy", "State", "Selangor, Malaysia", "", "ath"],
  [2024, "MSSD Merentas Desa", "District", "Selangor, Malaysia", "", "ath"],

  [2023, "Stem Invention & Innovation Competition", "International", "Online", "Bronze", "inv"],
  [2023, "IHEIID", "International", "Online", "Bronze", "inv"],
  [2023, "USA Computing Olympiad", "International", "Online", "", "code"],
  [2023, "Malaysia Computing Challenge", "National", "Online", "Silver", "code"],
  [2023, "Digital Ninja", "National", "Melaka, Malaysia", "Top 10, Semi-finalist", "code"],
  [2023, "National Scratch Olympiad", "National", "Online", "4th Place", "code"],
  [2023, "Asian English Olympiad", "National", "Online", "Medallist", "sch"],
  [2023, "Asian Science Olympiad", "National", "Online", "Merit", "sch"],
  [2023, "Beaver Computational Thinking", "National", "Online", "Honourable Mention", "code"],
  [2023, "Coolest Projects Malaysia", "National", "Online", "", "code"],
  [2023, "Kangaroo Mathematics Competition", "National", "Selangor, Malaysia", "", "sch"],
  [2023, "Asian Maths Olympiad", "National", "Online", "", "sch"],
  [2023, "Kancil Science Competition", "National", "Selangor, Malaysia", "", "sch"],
  [2023, "MSSS Skuasy", "State", "Selangor, Malaysia", "", "ath"],
];

const CAT_NAMES = { code: "Olympiads & coding", inv: "Invention & impact", sch: "Academic", ath: "Sport" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const filter = { year: "all", cat: "all", awards: false };

function renderRecord() {
  const list = document.getElementById("record");
  const rows = RECORD.filter(([y, , level, , award, cat]) => {
    if (filter.year !== "all" && String(y) !== filter.year) return false;
    if (level === "Placeholder") return filter.cat === "all" && !filter.awards;
    if (filter.cat !== "all" && cat !== filter.cat) return false;
    if (filter.awards && !award) return false;
    return true;
  });
  const real = rows.filter((r) => r[2] !== "Placeholder");
  const won = real.filter((r) => r[4]).length;
  document.getElementById("record-count").textContent =
    `${real.length} competition${real.length === 1 ? "" : "s"} · ${won} with an award`;

  list.innerHTML = rows.length
    ? rows.map(([y, name, level, venue, award, cat, detail], i) => {
        const cls = ["row", level === "Placeholder" && "placeholder"].filter(Boolean).join(" ");
        return `<li class="${cls}" style="--d:${Math.min(i, 12) * 30}ms">
          <span class="i">${String(i + 1).padStart(2, "0")}</span>
          <span class="name">${esc(name)}<span class="yr">${y}</span>${cat ? `<span class="cat"><i class="dot ${cat}"></i>${CAT_NAMES[cat]}</span>` : ""}</span>
          <span class="lvl ${level.toLowerCase()}"><i></i>${level}</span>
          <span class="venue">${esc(venue)}</span>
          <span class="award${award ? "" : " none"}">${award ? esc(award) : "Participant"}</span>
        </li>`;
      }).join("")
    : '<li class="empty">Nothing matches these filters yet.</li>';
}

function setupFilters() {
  const bind = (groupId, key) => {
    const tabs = document.querySelectorAll(`#${groupId} .tab`);
    tabs.forEach((tab) =>
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.setAttribute("aria-pressed", t === tab));
        filter[key] = tab.dataset[key];
        renderRecord();
      })
    );
  };
  bind("year-tabs", "year");
  bind("cat-tabs", "cat");
  document.getElementById("awards-only").addEventListener("change", (e) => {
    filter.awards = e.target.checked;
    renderRecord();
  });
}

function setupDialogs() {
  const openDialog = (id) => {
    const d = document.getElementById(id);
    if (!d) return;
    document.querySelectorAll("dialog[open]").forEach((o) => { if (o !== d) o.close(); });
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    history.replaceState(null, "", "#" + id.slice(2));
  };
  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    if (opener) openDialog(opener.dataset.open);
  });
  document.querySelectorAll("dialog:not(.lightbox)").forEach((d) => {
    d.querySelector(".d-close").addEventListener("click", () => d.close());
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
    d.addEventListener("close", () => { if (!document.querySelector("dialog[open]")) history.replaceState(null, "", location.pathname); });
  });
  const hash = location.hash.slice(1);
  if (hash && document.getElementById("d-" + hash)) openDialog("d-" + hash);
}

// Photo viewer: any gallery photo, or photo inside a detail view
function setupLightbox() {
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lb-img");
  const cap = document.getElementById("lb-cap");
  let set = [], idx = 0;
  const show = (i) => {
    idx = (i + set.length) % set.length;
    const fig = set[idx];
    const src = fig.querySelector("img");
    img.src = src.currentSrc || src.src;
    img.alt = src.alt;
    cap.textContent = (fig.querySelector("figcaption") || {}).textContent || src.alt;
    lb.classList.toggle("single", set.length < 2);
  };
  document.addEventListener("click", (e) => {
    const fig = e.target.closest(".gallery figure, .d-photos figure");
    if (!fig) return;
    set = [...fig.parentElement.querySelectorAll("figure")];
    show(set.indexOf(fig));
    lb.showModal();
  });
  lb.querySelector(".prev").addEventListener("click", () => show(idx - 1));
  lb.querySelector(".next").addEventListener("click", () => show(idx + 1));
  lb.querySelector(".d-close").addEventListener("click", () => lb.close());
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
  document.querySelectorAll(".gallery figure, .d-photos figure").forEach((f) => {
    f.tabIndex = 0;
    f.setAttribute("role", "button");
    f.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); f.click(); } });
  });
}

// Counters count up when the stats strip scrolls into view
function setupCounters() {
  const els = document.querySelectorAll("[data-count]");
  const run = (el) => {
    const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
    if (reduceMotion) { el.textContent = end.toFixed(dec); return; }
    const t0 = performance.now(), dur = 1400;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (end * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const countObserver = new IntersectionObserver((entries) =>
    entries.forEach((en) => { if (en.isIntersecting) { run(en.target); countObserver.unobserve(en.target); } }),
    { threshold: 0.6 });
  els.forEach((el) => countObserver.observe(el));
}

const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const lerp = (a, b, t) => a + (b - a) * t;

// Hero portrait: monochrome blue, with a colour "lens" that follows the cursor (or drifts on its own)
function setupLensPortrait() {
  const p = document.getElementById("portrait");
  const clip = p.querySelector(".portrait-clip");
  if (reduceMotion) { clip.style.setProperty("--r", "100%"); return; }
  let tx = 0.5, ty = 0.4, x = 0.5, y = 0.4, r = 0, tr = 70, inside = false, t0 = performance.now();
  const move = (e) => {
    const b = clip.getBoundingClientRect();
    tx = (e.clientX - b.left) / b.width; ty = (e.clientY - b.top) / b.height;
    inside = tx > -0.1 && tx < 1.1 && ty > -0.1 && ty < 1.1;
    if (inside) p.classList.add("touched");
  };
  // hover only: the photo reacts to a mouse moving over it, never to touch or drags
  p.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") move(e); });
  p.addEventListener("pointerleave", () => (inside = false));
  p.addEventListener("dragstart", (e) => e.preventDefault());
  p.addEventListener("contextmenu", (e) => e.preventDefault());
  const tick = (now) => {
    if (!inside) { // idle drift
      const k = (now - t0) / 1000;
      tx = 0.5 + Math.sin(k * 0.7) * 0.22; ty = 0.42 + Math.cos(k * 0.9) * 0.16;
    }
    tr = inside ? clip.offsetWidth * 0.24 : clip.offsetWidth * 0.17;
    x = lerp(x, tx, 0.12); y = lerp(y, ty, 0.12); r = lerp(r, tr, 0.08);
    clip.style.setProperty("--lx", (x * 100).toFixed(2) + "%");
    clip.style.setProperty("--ly", (y * 100).toFixed(2) + "%");
    clip.style.setProperty("--r", r.toFixed(1) + "px");
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function setupMarquee() {
  const track = document.querySelector(".marquee-track");
  track.innerHTML += track.innerHTML; // seamless loop
  [...track.children].slice(track.children.length / 2).forEach((el) => el.setAttribute("aria-hidden", "true"));
}

// Statement lights up word by word as it scrolls through the screen
function setupStatement() {
  const el = document.getElementById("statement");
  const hl = ["logic", "and", "imagination:"];
  let hlIndex = -1;
  const words = el.textContent.trim().split(/\s+/);
  words.forEach((w, i) => { if (w === "logic" && words[i + 2] === "imagination:") hlIndex = i; });
  el.innerHTML = words.map((w, i) => `<span class="w${i >= hlIndex && i < hlIndex + hl.length ? " hl" : ""}">${esc(w)}</span>`).join(" ");
  const spans = [...el.querySelectorAll(".w")];
  const update = () => {
    const b = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - b.top) / (b.height + innerHeight * 0.4)));
    const n = Math.round(p * spans.length);
    spans.forEach((s, i) => s.classList.toggle("on", i < n));
  };
  update();
  addEventListener("scroll", update, { passive: true });
}

// Balance: three panels; the chosen one opens (hover or tap/keyboard)
function setupAccordion() {
  const panels = [...document.querySelectorAll("#acc .panel")];
  const open = (p) => panels.forEach((x) => {
    x.classList.toggle("active", x === p);
    x.setAttribute("aria-expanded", x === p);
  });
  panels.forEach((p) => {
    p.addEventListener("click", () => {
      const wasOpen = p.classList.contains("active");
      open(p);
      // stacked layout (phones/tablets): keep the card just opened in view once the others collapse
      if (!wasOpen && matchMedia("(max-width: 960px)").matches) {
        setTimeout(() => {
          const top = p.getBoundingClientRect().top;
          if (top < 70 || top > innerHeight * 0.5) scrollTo({ top: scrollY + top - 80, behavior: reduceMotion ? "auto" : "smooth" });
        }, 320);
      }
    });
    p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(p); } });
    if (finePointer) p.addEventListener("pointerenter", () => open(p));
  });
}

// Activities list: a preview card showing the result follows the cursor and leans with its motion
function setupPeek() {
  if (!finePointer) return;
  const peek = document.getElementById("peek");
  const img = peek.querySelector("img");
  const cap = peek.querySelector(".peek-cap");
  let x = 0, y = 0, tx = 0, ty = 0, rot = 0, running = false;
  const loop = () => {
    const dx = tx - x;
    x = lerp(x, tx, 0.2); y = lerp(y, ty, 0.2);
    rot = lerp(rot, Math.max(-8, Math.min(8, dx * 0.08)), 0.15);
    peek.style.setProperty("--x", x + "px");
    peek.style.setProperty("--y", y + "px");
    peek.style.setProperty("--rot", rot.toFixed(2) + "deg");
    if (running) requestAnimationFrame(loop);
  };
  document.querySelectorAll(".proj").forEach((row) => {
    row.addEventListener("pointerenter", (e) => {
      img.src = row.dataset.img;
      cap.textContent = row.dataset.award || "";
      if (!running) { x = tx = e.clientX; y = ty = e.clientY; running = true; requestAnimationFrame(loop); }
      peek.classList.add("on");
    });
    row.addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; });
    row.addEventListener("pointerleave", () => peek.classList.remove("on"));
  });
  document.querySelector(".projects").addEventListener("pointerleave", () => { running = false; });
}

// Achievement cards tilt toward the cursor
function setupTilt() {
  if (!finePointer || reduceMotion) return;
  document.querySelectorAll(".ach").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const b = card.getBoundingClientRect();
      const px = (e.clientX - b.left) / b.width - 0.5, py = (e.clientY - b.top) / b.height - 0.5;
      card.classList.add("tilting");
      card.style.setProperty("--ry", (px * 7).toFixed(2) + "deg");
      card.style.setProperty("--rx", (-py * 7).toFixed(2) + "deg");
    });
    card.addEventListener("pointerleave", () => {
      card.classList.remove("tilting");
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--rx", "0deg");
    });
  });
}

// Buttons lean toward the cursor
function setupMagnetic() {
  if (!finePointer || reduceMotion) return;
  document.querySelectorAll(".magnetic, .socials a, .nav .btn").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const b = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.25}px, ${(e.clientY - b.top - b.height / 2) * 0.35}px)`;
    });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  });
}

function setupNav() {
  const nav = document.getElementById("nav");
  const bar = document.querySelector(".progress");
  const onScroll = () => {
    nav.classList.toggle("scrolled", scrollY > 20);
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  onScroll();
  addEventListener("scroll", onScroll, { passive: true });

  const toggle = nav.querySelector(".nav-toggle");
  const setOpen = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  nav.querySelectorAll(".nav-links a").forEach((a) =>
    a.addEventListener("click", (e) => {
      if (!nav.classList.contains("open")) return;
      const target = document.querySelector(a.getAttribute("href"));
      setOpen(false);
      if (!target) return;
      e.preventDefault();
      requestAnimationFrame(() => {
        const dist = target.getBoundingClientRect().top - 90;
        if (Math.abs(dist) > innerHeight * 1.5) scrollTo({ top: scrollY + dist - Math.sign(dist) * innerHeight * 0.6, behavior: "instant" });
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
        history.replaceState(null, "", a.getAttribute("href"));
      });
    })
  );
  addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) setOpen(false); });
  matchMedia("(min-width: 761px)").addEventListener("change", (m) => { if (m.matches) setOpen(false); });

  const links = [...nav.querySelectorAll('.nav-links a[href^="#"]:not(.btn)')];
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id));
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  ["about", "balance", "activities", "achievements"].forEach((id) => spy.observe(document.getElementById(id)));
}

function setupReveal() {
  const revealObserver = new IntersectionObserver(
    (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); revealObserver.unobserve(en.target); } }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  // headline numbers come from the record so they stay correct when it changes
  // 2023 results appear only in the record list, so headline numbers count 2024 onwards
  const real = RECORD.filter((r) => r[2] !== "Placeholder" && r[0] >= 2024);
  document.getElementById("stat-comps").dataset.count = real.length;
  document.getElementById("stat-intl").dataset.count = real.filter((r) => r[2] === "International" && r[4]).length;

  renderRecord();
  setupFilters();
  setupDialogs();
  setupLightbox();
  setupCounters();
  setupNav();
  setupReveal();
  setupLensPortrait();
  setupMarquee();
  setupStatement();
  setupAccordion();
  setupPeek();
  setupTilt();
  setupMagnetic();

  const born = new Date(2010, 0, 4), now = new Date();
  let age = now.getFullYear() - born.getFullYear();
  if (now < new Date(now.getFullYear(), 0, 4)) age--;
  document.querySelectorAll("[data-age]").forEach((el) => (el.textContent = age));
  document.querySelectorAll("[data-this-year]").forEach((el) => (el.textContent = now.getFullYear()));
});
