/* =========================================================
   Miro Lagueux — Script unique du site (v25)
   Pages : index.html, offre.html, demos.html, a-propos.html
   - Le texte FRANÇAIS est dans les fichiers HTML (sauf les
     descriptions de démos : objet FR plus bas).
   - Le texte ANGLAIS est dans EN ci-dessous (mêmes clés que data-i18n).
   - Aucun témoin, aucun stockage : la langue est gardée dans l'URL.
   ========================================================= */
const EN = {
  "a1.d": "Analyze the project with you and design the training on paper.",
  "a1.t": "Before",
  "a2.d": "Measure learners’ starting skills and knowledge.",
  "a2.t": "At the start",
  "a3.d": "Track progress and adjust along the way.",
  "a3.t": "During",
  "a4.d": "Validate learning as soon as training ends.",
  "a4.t": "At the end",
  "a5.d": "Measure real-world application in the workplace, some time later.",
  "a5.t": "On the job",
  "about.l1": "Education",
  "about.l2": "Languages",
  "about.l3": "Expertise",
  "about.p": "Over the course of our career, we have designed training content focused on lasting behaviour adoption for large corporations, and taken part in more than 100 large-scale LMS implementations. Today, we put that experience to work for your training content: design, writing, integration and measurement of results.",
  "about.p2": "We have worked with professional orders, small and medium-sized businesses, public services and large corporations, as well as in adult education, CEGEPs, universities, vocational training and corporate services.",
  "about.role2": "Founder, learning technologist and linguist",
  "about.title": "Linguists by training, learning technologists by trade.",
  "about.v1": "Linguistics and professional writing, translation, learning technology",
  "about.v2b": "French and English. Mexican Spanish on request.",
  "about.v3": "Learning design, LMS and SCORM, online and self-paced training, language and linguistics, generative AI, data analysis, training videos, video editing, audio processing, HTML and CSS.",
  "approach.sub3": "Here is our approach for a complete learning path.",
  "approach.title3": "Creating content is one thing. Getting people to adopt new behaviours is another.",
  "apropos.meta.desc": "Ten years of experience in training and learning technology: learning design, linguistics, LMS and SCORM.",
  "apropos.meta.title": "About — Miro Lagueux",
  "aria.ca": "Flag of Canada",
  "aria.lang": "Language",
  "aria.qc": "Flag of Quebec",
  "contact.p2": "Tell us about your audience, your goals and your timeline. We’ll reply with a written quote within 2 business days.",
  "contact.title": "A training project? <br>Let’s talk.",
  "demos.meta.desc": "Online training demos: complete lockout module, modular blocks, video tutorial, interactive quiz, job aid and narration.",
  "demos.meta.title": "Demos — Miro Lagueux",
  "dm.blocs.d": "Clean, responsive content blocks assembled to fit your need: a short microlearning piece or a complete training course, on desktop and on mobile.",
  "dm.blocs.t": "Custom modular blocks",
  "dm.cadenassage.d": "An animated, narrated scenario, a diagram of the five steps, an activity and a quiz. In French. This module does not replace employer-required training or each machine’s written procedure.",
  "dm.cadenassage.t": "Lockout: 5 steps before you step in",
  "dm.full": "Open full screen",
  "dm.jobaid.d": "A form to fill out on a phone before a task, download as PDF or email to a supervisor.",
  "dm.jobaid.t": "Interactive job aid: PAR 5 in OHS",
  "dm.lead3": "Each style meets a different need. Compare them, then tell us which one suits your audience.",
  "dm.nav": "Choose a demo",
  "dm.notice.d2": "These demos use fictional situations and give a glimpse of the forms a training activity can take. Yours will start from your content, your audience and your brand. We can also show you examples tailored to your need during a free 30-minute call.",
  "dm.notice.t2": "Your training will be custom-built.",
  "dm.quiz.d": "Varied questions with instant feedback, to validate learning.",
  "dm.quiz.t": "Interactive quiz",
  "dm.start": "Start the module",
  "dm.start.p": "Three short lessons. Sound recommended.",
  "dm.title2": "Try before you choose.",
  "dm.tutoriel.d": "A clear, polished tutorial that guides users through a task step by step.",
  "dm.tutoriel.t": "Video tutorial",
  "dm.voix.d": "A natural, fluid and localized voice. Listen to the presentation of our services.",
  "dm.voix.t": "Next-generation AI narration",
  "foot.note": "No forms, no cookies and no tracking on this site.",
  "home.about": "Learn more about us",
  "home.d1.d": "Complete learning paths, interactive modules and quizzes, videos, writing and translation. AI saves us time, human judgment guarantees quality.",
  "home.d1.t": "Design",
  "home.d2.d": "We upload and test your content in your LMS, then keep it up to date. We also train your staff online.",
  "home.d2.t": "Integrate",
  "home.d3.d": "We measure learning and its application at work, then analyze the data to demonstrate the real impact of training.",
  "home.d3.t": "Measure",
  "home.demos": "See our demos",
  "home.do": "From the first outline to results on the job.",
  "home.exp": "Ten years of experience and more than 100 LMS and training projects.",
  "home.exp.d": "For professional orders, small and medium-sized businesses, public services and large corporations.",
  "home.lead3": "We design turnkey online training content that lastingly changes how people work. And we measure the results.",
  "home.meta.desc": "Turnkey online training design for professional orders, organizations and businesses: learning paths, interactive SCORM modules and quizzes, FR-EN writing and translation, integration into your LMS and results measurement.",
  "home.meta.title": "Miro Lagueux — E-learning Content and Online Training Design",
  "home.offer": "See our services",
  "home.title": "<span style=\"white-space:nowrap\">Human-centred</span> training that changes behaviour.",
  "legal.close": "Close",
  "legal.link": "Privacy",
  "legal.p1": "This website does not collect personal information. It uses no forms, no cookies, no analytics and no third-party trackers. Its fonts and scripts are hosted on the site itself.",
  "legal.p1b": "The demos are hosted on this site. Some of them, however, load fonts or technical elements from external providers, only when you open them. Those providers then receive standard technical connection data.",
  "legal.p2": "The hosting provider may keep standard technical logs (such as IP address and browser type) for security and operation purposes.",
  "legal.p3": "Your language choice is kept only in the page address. Site published by Miro Lagueux.",
  "legal.title": "Privacy & legal notice",
  "mail.subject": "Quote request",
  "nav.about": "About",
  "nav.contact": "Contact",
  "nav.demos": "Demos",
  "nav.home": "Home",
  "nav.services": "Services",
  "of.a1": "LMS integration and SCORM testing of an existing module",
  "of.a2": "Job aid, quick reference or technical guide",
  "of.a3": "Video or tutorial",
  "of.a4": "Translation and localization FR ↔ EN (Mexican Spanish on request)",
  "of.a5": "Writing and language editing",
  "of.a6": "Update of an existing module",
  "of.a7": "Learning technology consulting",
  "of.a8": "Learning design and technology",
  "of.a9": "Online staff training",
  "of.alc.sub2": "For a one-off need, an update or to support your team on short notice. You only pay for what you need.",
  "of.alc.title3": "À la carte, one single rate",
  "of.c1.d": "No payment upfront. Completed work is invoiced monthly. For larger projects, payment milestones are agreed in the quote. Prices in Canadian dollars.",
  "of.c1.t": "Payment",
  "of.c2.d": "Timelines are indicative and confirmed in the quote. Once the project is under way, we deliver as quickly as possible.",
  "of.c2.t": "Timelines",
  "of.c3.d": "The rounds included in the package are covered. Additional revisions are billed at the hourly rate.",
  "of.c3.t": "Revisions",
  "of.c4.d": "The source content, a subject matter expert available for approvals and test access to your LMS.",
  "of.c4.t": "What you provide",
  "of.c5.d": "All deliverables are handed over to you and belong to you once paid. A copy is securely archived, which makes future updates easier.",
  "of.c5.t": "Deliverables and ownership",
  "of.c6.d": "Project files are stored in a secure Microsoft cloud. Training content contains no personally identifiable information. Questions about data security? Write to us.",
  "of.c6.t": "Hosting and security",
  "of.cta.pdf": "Download the offer as PDF",
  "of.cta.quote": "Request a quote",
  "of.delay": "Indicative timeline",
  "of.lead": "A job aid to produce, a module to integrate into your LMS or a complete learning path: we adapt to the size of your need. Every engagement starts with a free written quote.",
  "of.o1.d": "30 minutes, free of charge, to understand your need, your audience and your constraints.",
  "of.o1.t": "Discovery call",
  "of.o2.d": "Deliverables, indicative timeline and price, approved before any work begins.",
  "of.o2.t": "Written quote",
  "of.o3.d": "High-level plan: objectives, structure, approach and assessment. <b>You approve it.</b>",
  "of.o3.t": "Macro design",
  "of.o4.d": "Detailed plan: content, screens, interactions and narration. <b>You approve it.</b>",
  "of.o4.t": "Micro design",
  "of.o5.d": "Development true to the approved micro design, then revisions according to the package.",
  "of.o5.t": "Production and revisions",
  "of.o6.d": "Go-live and testing in your LMS, then results measurement depending on the package.",
  "of.o6.t": "Delivery and integration",
  "of.ord.sub": "Do you offer mandatory continuing education? We turn your trainers’ expertise into clear, assessed online activities that are easy to update.",
  "of.ord.title3": "Are you a professional order?",
  "of.ord1.d": "Objectives, duration and assessment designed around your criteria for recognizing continuing education hours.",
  "of.ord1.t": "Built for your requirements",
  "of.ord2.d": "Knowledge check quizzes and completion tracking, ready to feed the certificate issued by your platform.",
  "of.ord2.t": "Learning assessment",
  "of.ord3.d": "Your trainers bring the knowledge. We turn it into engaging online training, without burdening them with the technical side.",
  "of.ord3.t": "With your experts",
  "of.ord4.d": "Regulations or practice changed? We update your activities quickly, from the source files.",
  "of.ord4.t": "Always up to date",
  "of.p1.d": "Your existing content (PowerPoint, PDF, Word) turned into an interactive online module.",
  "of.p1.delay": "1 to 2 weeks",
  "of.p1.i1": "Tool chosen to match the style you want",
  "of.p1.i2": "Interactive layout of your content",
  "of.p1.i3": "Knowledge check quiz",
  "of.p1.i4": "1 round of revisions",
  "of.p1.i5": "Tested SCORM package, ready for your LMS",
  "of.p1.t": "Convert existing training into interactive content",
  "of.p2.d": "Training designed from A to Z to get your learners acting, not just informed.",
  "of.p2.delay": "3 to 5 weeks",
  "of.p2.i1": "Needs analysis and learning objectives",
  "of.p2.i2": "<b>Macro design</b>: high-level training plan, approved by you",
  "of.p2.i3": "<b>Micro design</b>: detailed screen-by-screen plan, approved by you",
  "of.p2.i4": "Scenarios and interactions",
  "of.p2.i5": "Quizzes and final assessment",
  "of.p2.i6": "Realistic next-generation AI narration (FR or EN)",
  "of.p2.i7": "2 rounds of revisions",
  "of.p2.i8": "Integration and testing in your LMS",
  "of.p2.i9": "Source files included",
  "of.p2.t": "Custom interactive module",
  "of.p3.d": "A learning path measured all the way to the workplace, for tangible and lasting results.",
  "of.p3.delay": "6 to 10 weeks",
  "of.p3.i1": "Everything in the custom package",
  "of.p3.i2": "Macro and micro design of the full path, approved by you",
  "of.p3.i3": "Learning path of 3 modules or more",
  "of.p3.i4": "Job aids and quick references",
  "of.p3.i5": "Measurement before, during and after training",
  "of.p3.i6": "Follow-up on on-the-job application",
  "of.p3.i7": "Results analysis report",
  "of.p3.t": "Behaviour change",
  "of.plans.sub": "Every project is unique. The price is set in a free written quote, based on complexity and volume.",
  "of.plans.title3": "Three packages for complete projects",
  "of.proc.sub": "For custom modules and learning paths, nothing is produced until you have approved the macro design, then the micro design.",
  "of.proc.title3": "How it works",
  "of.rate.n": "$75",
  "of.rate.u": "per hour",
  "of.terms.title3": "Practical questions",
  "of.title": "From on-demand help to complete projects.",
  "of.tools.d": "Each style has its strengths: clean microlearning, interactive scenarios, simulations or quizzes. We use many SCORM content authoring tools depending on the need, along with AI, audio processing, graphic design and video editing tools. We choose the ones that suit your audience and your LMS.",
  "of.tools.link2": "All services and rates",
  "of.tools.t2": "Training style",
  "of.valid": "Rates in effect at the time of viewing. Final quote provided in writing.",
  "of.voice.d": "Narration is produced with the latest speech synthesis models: natural, expressive and highly realistic, in French and English.",
  "of.voice.d2": "Prefer a real voice? We also work with professional narrators, in French and English. Rates on request.",
  "of.voice.t": "AI narration or human voice",
  "offre.meta.desc": "On-demand services and complete e-learning projects for professional orders and organizations: content integration in your LMS, translation, job aids, learning design, interactive modules and behaviour change learning paths.",
  "offre.meta.title": "Service offer — Miro Lagueux",
  "s1.d": "We design your learning paths end to end: needs analysis, storyboarding, content, assessments and results measurement.",
  "s1.t": "Complete learning paths",
  "s2.d": "We build interactive modules and quizzes, delivered as SCORM and ready to deploy in your LMS.",
  "s2.t": "Interactive SCORM training & quizzes",
  "s3.d": "We write, edit and adapt your training content, scripts and guides in French and English.",
  "s3.t": "Writing, translation & localization",
  "s4.d": "We upload and test your modules in your LMS, then update them as needed so your content stays reliable and current.",
  "s4.t": "Content integration in your LMS",
  "s5.d": "We use AI and the latest technologies to produce faster, then add the human expertise and judgment that guarantee quality and accuracy.",
  "s5.t": "AI-assisted content, with a human touch",
  "s6.d": "We produce and edit learning videos, tutorials and clear technical guides to support your users.",
  "s6.t": "Microlearning videos, tutorials & technical guides",
  "s7.d": "We measure learning and on-the-job application, then analyze the data to demonstrate the real impact of training.",
  "s7.t": "Results measurement & analysis",
  "s8.d": "Drawing on our training experience, we train your staff online on your processes and ways of working.",
  "s8.t": "Training",
  "sc.aria": "Scenario: a box is stuck in a conveyor",
  "sc.b1": "Two seconds, that’s all!",
  "sc.b2a": "Oh, the line stopped.",
  "sc.b2b": "I’ll start it again.",
  "sc.start": "START",
  "sc.stop": "STOP!",
  "sc.zone1": "DANGER",
  "sc.zone2": "ZONE",
  "services.title2": "What we do",
  "skip": "Skip to content"
};

/* =========================================================
   Langue (français par défaut, ?lang=en pour l'anglais)
   ========================================================= */
const page = document.body.dataset.page;            // "home", "offre", "demos" ou "apropos"
const html = document.documentElement;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const metaDesc = $('meta[name="description"]');

const FR = {
  "mail.subject": "Demande d’estimation",
  "g.replay": "Recommencer",
  /* Descriptions affichées au-dessus de la démo choisie */
  "dm.cadenassage.d": "Une mise en situation animée et narrée, un schéma des cinq étapes, une activité et un quiz. Ce module ne remplace ni la formation exigée par l’employeur ni la procédure écrite de chaque machine.",
  "dm.blocs.d": "Des blocs de contenu épurés et adaptatifs, assemblés selon votre besoin : une courte capsule de microapprentissage ou une formation complète, sur ordinateur comme sur téléphone.",
  "dm.tutoriel.d": "Un tutoriel clair et soigné, qui guide l’utilisateur pas à pas dans une tâche.",
  "dm.quiz.d": "Des questions variées avec rétroaction immédiate, pour valider les acquis.",
  "dm.jobaid.d": "Une fiche à remplir sur cellulaire avant une tâche, à télécharger en PDF ou à envoyer à son supérieur par courriel.",
  "dm.voix.d": "Une voix naturelle, fluide et localisée. Écoutez la présentation de nos services."
};
$$("[data-i18n]").forEach(el => { FR[el.dataset.i18n] = el.innerHTML; });
$$("[data-i18n-aria]").forEach(el => { FR[el.dataset.i18nAria] = el.getAttribute("aria-label"); });
FR[page + ".meta.title"] = document.title;
FR[page + ".meta.desc"] = metaDesc.content;
const T = k => (html.lang === "en" ? EN : FR)[k] ?? FR[k];

const baseHref = new Map($$("a[data-keep-lang]").map(a => [a, a.getAttribute("href")]));
const withLang = href => {
  if (html.lang !== "en") return href;
  const [path, hash] = href.split("#");
  return path + "?lang=en" + (hash ? "#" + hash : "");
};
let onLang = () => {};

function setLang(lang, updateUrl = true) {
  html.lang = lang;
  $$("[data-i18n]").forEach(el => { el.innerHTML = T(el.dataset.i18n); });
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", T(el.dataset.i18nAria)));
  $$("[data-i18n-mail]").forEach(a => { a.href = "mailto:info@mirolagueux.com?subject=" + encodeURIComponent(T("mail.subject")); });
  baseHref.forEach((href, a) => a.setAttribute("href", withLang(href)));
  document.title = T(page + ".meta.title");
  metaDesc.content = T(page + ".meta.desc");
  $$(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  if (updateUrl) {
    const url = new URL(location.href);
    if (lang === "en") url.searchParams.set("lang", "en"); else url.searchParams.delete("lang");
    history.replaceState(null, "", url);
  }
  onLang();
}
$$(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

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
  const ancien = { "#services": "offre.html", "#work": "a-propos.html", "#about": "a-propos.html" }[location.hash];
  if (ancien) location.replace(ancien + location.search);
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
    desc.textContent = T("dm." + actif.dataset.demo + ".d");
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
  onLang = textes;
}

setLang(new URLSearchParams(location.search).get("lang") === "en" ? "en" : "fr", false);
