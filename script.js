/* =========================================================
   Miro Lagueux — Script unique du site (v31)
   Pages françaises : index, offre, demos, a-propos (.html)
   Pages anglaises : en/index, en/services, en/demos, en/about (.html)
   - Tous les textes sont dans les fichiers HTML de chaque langue.
   - Aucun témoin, aucun stockage : la langue est dans l'adresse.
   ========================================================= */
const page = document.body.dataset.page;            // "home", "offre", "demos" ou "apropos"
const html = document.documentElement;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Anciennes adresses anglaises (?lang=en) : on mène à la vraie page anglaise */
if (html.lang === "fr" && new URLSearchParams(location.search).get("lang") === "en")
  location.replace($('.lang a[lang="en"]').getAttribute("href") + location.hash);
/* On garde la section ou la démo affichée en changeant de langue */
$$(".lang a").forEach(a => a.addEventListener("click", () => { a.hash = location.hash; }));

/* =========================================================
   Menu mobile, confidentialité, courriel, PDF
   ========================================================= */
const top_ = $(".top"), menuBtn = $(".menu-btn"), legal = $("#legal");
const menu = open => { top_.classList.toggle("ouvert", open); menuBtn.setAttribute("aria-expanded", String(open)); };
menuBtn.addEventListener("click", () => menu(!top_.classList.contains("ouvert")));
$$(".nav a").forEach(a => a.addEventListener("click", () => menu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });
$("#legalOpen").addEventListener("click", () => legal.showModal());
$("#legalClose").addEventListener("click", () => legal.close());
legal.addEventListener("click", e => { if (e.target === legal) legal.close(); });
$("#year").textContent = new Date().getFullYear();
$("#printBtn")?.addEventListener("click", () => { $$("details").forEach(d => { d.open = true; }); window.print(); });
/* =========================================================
   Accueil : le tracé du parcours se dessine quand on y arrive
   ========================================================= */
if (page === "home") {
  /* Anciennes ancres de l'accueil, devenues des pages */
  const ancien = (html.lang === "en"
    ? { "#services": "/en/services", "#work": "/en/about", "#about": "/en/about" }
    : { "#services": "/offre", "#work": "/a-propos", "#about": "/a-propos" })[location.hash];
  if (ancien) location.replace(ancien);
  const trajet = $(".trajet");
  trajet.classList.add("attente");
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { trajet.classList.remove("attente"); o.disconnect(); } }, { threshold: .45 }).observe(trajet);
}

/* =========================================================
   Démos : une seule scène, on change de démo sans quitter la page
   ========================================================= */
if (page === "demos") {
  const ecran = $("#ecran"), affiche = $("#affiche"), titre = $("#demo-titre"), desc = $("#demo-desc"), plein = $("#demo-plein");
  const liens = $$(".choix-demo a");
  let actif = liens[0];
  const cadre = (src, t) => { const f = document.createElement("iframe"); f.src = src; f.title = t; f.allow = "autoplay; fullscreen"; return f; };
  const textes = () => {
    titre.textContent = $("b", actif).textContent;
    desc.textContent = actif.dataset.desc;
  };
  function choisir(a, defiler) {
    actif = a;
    liens.forEach(l => l === a ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current"));
    textes();
    const src = a.getAttribute("href"), type = a.dataset.type;
    plein.href = src;
    ecran.className = "ecran" + (type === "telephone" || type === "audio" ? " " + type : "");
    let el;
    if (type === "affiche") el = affiche;
    else if (type === "video" || type === "audio") { el = document.createElement(type); el.controls = true; el.preload = "metadata"; el.src = src; el.setAttribute("aria-label", titre.textContent); }
    else el = cadre(src, titre.textContent);
    ecran.replaceChildren(el);
    if (defiler) $(".scene-demo").scrollIntoView({ block: innerWidth > 860 ? "nearest" : "start" });
  }
  liens.forEach(a => a.addEventListener("click", e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); history.replaceState(null, "", "#" + a.dataset.demo); choisir(a, true);
  }));
  /* La formation est chargée seulement au clic */
  $("#demarrer").addEventListener("click", () => { const f = cadre(actif.getAttribute("href"), titre.textContent); ecran.replaceChildren(f); f.focus(); });
  const voulu = liens.find(l => "#" + l.dataset.demo === location.hash);
  choisir(voulu || liens[0], false);
  if (voulu) requestAnimationFrame(() => $(".demos").scrollIntoView());
}

