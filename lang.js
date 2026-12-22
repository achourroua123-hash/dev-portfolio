(function () {
  const FILES = {
    en: { cv: 'CV_Roua_Achour_EN.pdf', cl: 'Cover_Letter_Roua_Achour_EN.pdf' },
    fr: { cv: 'CV_Roua_Achour_FR.pdf', cl: 'Cover_Letter_Roua_Achour_FR.pdf' }
  };
  const FR = {
    "Home":"Accueil","About":"À propos","Services":"Services","Skills":"Compétences","Qualification":"Parcours","Projects":"Projets","Contact":"Contact",
    "Hi, I'm":"Bonjour, je suis",
    "I turn data into real-world solutions through artificial intelligence. I design robust, scalable, and high-performing predictive systems.":"Je transforme les données en solutions concrètes grâce à l'intelligence artificielle. Je conçois des systèmes prédictifs robustes, évolutifs et performants.",
    "Let's Talk ▸":"Discutons ▸","Scroll Down":"Défiler",
    "‹ About Me /›":"‹ À propos /›","My introduction":"Ma présentation",
    "5th-year Computer Engineering student, specializing in AI & Data Science at EPI Digital School (Sousse, Tunisia). I'm looking for an opportunity to apply my technical skills, gain hands-on experience, and deepen my knowledge in AI and development.":"Étudiante en 5ème année d'ingénierie informatique, spécialisée en IA & Data Science à EPI Digital School (Sousse, Tunisie). Je cherche une opportunité pour appliquer mes compétences, acquérir de l'expérience pratique et approfondir mes connaissances en IA et en développement.",
    "Passionate about AI, Machine Learning, and Computer Vision.":"Passionnée par l'IA, le Machine Learning et la Computer Vision.",
    "Full-stack development experience (Angular, Spring Boot, Laravel, React).":"Expérience en développement full-stack (Angular, Spring Boot, Laravel, React).",
    "Particularly interested in dataset-related work: preparation, cleaning, analysis, annotation.":"Particulièrement intéressée par le travail sur les données : préparation, nettoyage, analyse, annotation.",
    "Years of higher education":"Années d'études supérieures","Projects completed":"Projets réalisés","Internships completed":"Stages effectués",
    "✉️ Cover Letter":"✉️ Lettre de motivation",
    "‹ Services /›":"‹ Services /›","What I Offer":"Ce que je propose",
    "A mix of AI/ML, full-stack development, and data-focused work.":"IA/ML, développement full-stack et travail sur les données.",
    "AI & Machine Learning":"IA & Machine Learning",
    "I design predictive and Computer Vision models (risk prediction, medical detection) using Python, Pandas, NumPy, and OpenCV.":"Je conçois des modèles prédictifs et de Computer Vision (prédiction de risques, détection médicale) avec Python, Pandas, NumPy et OpenCV.",
    "View My GitHub ▸":"Voir mon GitHub ▸","Full-Stack Development":"Développement full-stack",
    "I build complete web applications with Angular, Spring Boot, Laravel, React, and PHP, connected to MySQL/MongoDB.":"Je développe des applications web complètes avec Angular, Spring Boot, Laravel, React et PHP, connectées à MySQL/MongoDB.",
    "View My Projects ▸":"Voir mes projets ▸","Data & Testing":"Données & Tests",
    "I'm particularly interested in software testing and dataset processing: preparation, cleaning, analysis, and annotation.":"Je m'intéresse particulièrement aux tests logiciels et au traitement des données : préparation, nettoyage, analyse et annotation.",
    "Get In Touch ▸":"Me contacter ▸",
    "‹ My Skills /›":"‹ Mes compétences /›","My Technical Skills":"Mes compétences techniques",
    "Languages, frameworks, and tools I use to build and ship projects.":"Les langages, frameworks et outils que j'utilise pour mes projets.",
    "Data Analysis":"Analyse de données","Data Cleaning":"Nettoyage de données","Model Evaluation":"Évaluation de modèles","Language":"Langage","Database":"Base de données","AI & Data":"IA & Data","Multimedia":"Multimédia","Game Dev":"Jeux vidéo","Tools":"Outils",
    "‹ Qualification /›":"‹ Parcours /›","My Journey":"Mon parcours",
    "My academic path and hands-on experience so far.":"Ma formation et mes expériences pratiques.",
    "🎓 Education":"🎓 Formation","💼 Experience":"💼 Expérience",
    "4th-Year Computer Engineering - AI & Data Science":"4ème année d'ingénierie informatique - IA & Data Science",
    "EPI Digital School, Sousse, Tunisia":"EPI Digital School, Sousse, Tunisie",
    "🗓 2025 - Present":"🗓 2025 - Présent",
    "Professional Master's in Web & Multimedia Services":"Mastère professionnel en services web et multimédia",
    "Bachelor's in Computer Science - Computing and Multimedia":"Licence en informatique - Informatique et multimédia",
    "High School Diploma in Computer Science":"Baccalauréat en informatique",
    "Farhat Hached High School, M'saken":"Lycée Farhat Hached, M'saken",
    "Final Year Project - Heart Attack Prediction System":"Projet de fin d'année - Prédiction du risque de crise cardiaque",
    "EPI Digital School — AI/ML model for predicting heart attack risk (Pandas, NumPy)":"EPI Digital School — modèle IA/ML de prédiction du risque de crise cardiaque (Pandas, NumPy)",
    "🗓 February 2025 - May 2026":"🗓 Février 2025 - Mai 2026",
    "Internship - Full Stack Web Development":"Stage - Développement web full-stack",
    "Axia Solutions, M'saken — Travel Hub booking application (PHP 8, MySQL, jQuery/AJAX, Bootstrap 5)":"Axia Solutions, M'saken — application de réservation Travel Hub (PHP 8, MySQL, jQuery/AJAX, Bootstrap 5)",
    "🗓 February 2024 - May 2024":"🗓 Février 2024 - Mai 2024",
    "Summer Internship - Frontend Web Development":"Stage d'été - Développement web frontend",
    "Axia Solutions, M'saken — Product management website (Angular, Spring Boot)":"Axia Solutions, M'saken — site de gestion de produits (Angular, Spring Boot)",
    "🗓 June 2023":"🗓 Juin 2023",
    "Summer Internship - Information Management":"Stage d'été - Gestion de l'information",
    "TAV - Habib Bourguiba International Airport, Monastir — Laravel/React.js application via REST API":"TAV - Aéroport international Habib Bourguiba, Monastir — application Laravel/React.js via API REST",
    "🗓 July 2022":"🗓 Juillet 2022",
    "‹ My work /›":"‹ Mes travaux /›","My Projects & Achievements":"Mes projets et réalisations",
    "A selection of academic projects, internships, and hackathons.":"Une sélection de projets académiques, de stages et de hackathons.",
    "TravelHub – Travel Booking Platform":"TravelHub – Plateforme de réservation de voyages",
    "Travel booking web application...":"Application web de réservation de voyages...",
    "Live Demo ↗":"Démo en ligne ↗",
    "Distributed clinic blockchain prototype for medical exams and billing with role-based encryption, PoW, digital signatures, and tamper-detection demos. Technologies: Blockchain, PoW, Cryptography, Web.":"Prototype de blockchain distribuée pour les examens médicaux et la facturation d'une clinique : chiffrement par rôle, PoW, signatures numériques et détection de falsification. Technologies : Blockchain, PoW, cryptographie, web.",
    "Vehicle Recognition & Price Prediction":"Reconnaissance de véhicules et prédiction de prix",
    "AI web application that identifies a vehicle's brand and model from an image and estimates its price. Technologies: Python, MobileNetV2, Random Forest, Flask, and React.js.":"Application web d'IA qui identifie la marque et le modèle d'un véhicule à partir d'une image et estime son prix. Technologies : Python, MobileNetV2, Random Forest, Flask et React.js.",
    "CardioGuard - Heart Disease Prediction System":"CardioGuard - Prédiction des maladies cardiaques",
    "Full-stack web application for predicting heart disease risk using a Machine Learning model. Includes user authentication, password recovery by email, a validated medical questionnaire, and a responsive Bootstrap interface. Technologies: Python, Flask, scikit-learn, pandas, SQLite.":"Application web full-stack de prédiction du risque de maladie cardiaque avec un modèle de Machine Learning : authentification, récupération du mot de passe par e-mail, questionnaire médical validé et interface Bootstrap responsive. Technologies : Python, Flask, scikit-learn, pandas, SQLite.",
    "FansBook - Influencer Collaboration Platform":"FansBook - Plateforme de collaboration avec des influenceurs",
    "Mobile application that connects entrepreneurs with influencers. Entrepreneurs can find suitable influencers for their business, while influencers can discover new collaboration opportunities. Technologies: Ionic 6, Angular, Firebase.":"Application mobile qui met en relation entrepreneurs et influenceurs. Les entrepreneurs trouvent des influenceurs adaptés à leur activité et les influenceurs découvrent de nouvelles collaborations. Technologies : Ionic 6, Angular, Firebase.",
    "Travel Mobile Application":"Application mobile de voyage",
    "Mobile travel application with user authentication and role-based access control. Includes account creation, login, user management, and separate User and Admin roles.":"Application mobile de voyage avec authentification et contrôle d'accès par rôle : création de compte, connexion, gestion des utilisateurs et rôles Utilisateur et Admin.",
    "CineDream - AI Movie Recommendation Platform":"CineDream - Recommandation de films par IA",
    "Intelligent full-stack movie platform with movie management, user authentication, search, and personalized movie recommendations using Machine Learning algorithms. Technologies: Next.js, Node.js, MongoDB, Flask, and Machine Learning.":"Plateforme de films intelligente full-stack : gestion des films, authentification, recherche et recommandations personnalisées par Machine Learning. Technologies : Next.js, Node.js, MongoDB, Flask et Machine Learning.",
    "Filmothèque - Movie Management System":"Filmothèque - Gestion de films",
    "Full-stack movie library application for managing films and categories. Users can add, edit, delete, and search movies by title, with detailed descriptions and categories. Technologies: Angular, JavaScript, REST API, MySQL, and MongoDB.":"Application full-stack de gestion de films et de catégories : ajout, modification, suppression et recherche par titre, avec descriptions détaillées. Technologies : Angular, JavaScript, API REST, MySQL et MongoDB.",
    "Office HR Management":"Gestion des ressources humaines",
    "Full-stack human resources management application for managing employees and company data. Includes authentication, dashboard, and complete employee CRUD operations. Technologies: Angular 16, Laravel 10, MySQL, and Laravel Sanctum.":"Application full-stack de gestion des employés et des données de l'entreprise : authentification, tableau de bord et CRUD complet. Technologies : Angular 16, Laravel 10, MySQL et Laravel Sanctum.",
    "‹ Contact Me /›":"‹ Contactez-moi /›","Get in touch":"Restons en contact",
    "Have an opportunity or a question? I'd love to hear from you.":"Une opportunité ou une question ? Écrivez-moi.",
    "Call Me":"Appelez-moi","Email":"E-mail","Location":"Localisation","Sousse, Tunisia":"Sousse, Tunisie",
    "Full Name":"Nom complet","Message":"Message","Send Message ▸":"Envoyer ▸","Sending...":"Envoi...",
    "Sending your message...":"Envoi de votre message...",
    "✅ Message sent successfully! I will get back to you soon.":"✅ Message envoyé ! Je vous répondrai bientôt.",
    "❌ Oops! Something went wrong. Please try again later.":"❌ Une erreur est survenue. Veuillez réessayer plus tard.",
    "Computer Engineering Student - AI & Data Science":"Étudiante en ingénierie informatique - IA & Data Science",
    "Contact Me":"Contactez-moi","© 2026 Designed and Developed by Roua Achour ❤":"© 2026 Conçu et développé par Roua Achour ❤",
    "your name":"votre nom","your@email.com":"votre@email.com","Your message":"Votre message"
  };
  const ROLES = {
    en: ["Computer Engineering Student - AI & Data Science","Full-Stack Developer","Machine Learning Enthusiast","Data & Testing Enthusiast"],
    fr: ["Étudiante en ingénierie - IA & Data Science","Développeuse Full-Stack","Passionnée de Machine Learning","Passionnée de données et de tests"]
  };

  let lang = 'en';
  try { lang = localStorage.getItem('lang') === 'fr' ? 'fr' : 'en'; } catch (e) {}

  const originals = new WeakMap();
  const clean = s => s.replace(/\s+/g, ' ').trim();

  function translateNode(node) {
    let o = originals.get(node);
    // nouveau texte écrit par le site (ex. formulaire) : on le mémorise
    if (!o || (node.nodeValue !== o.en && node.nodeValue !== o.shown)) o = { en: node.nodeValue };
    const t = FR[clean(o.en)];
    o.shown = (lang === 'fr' && t) ? o.en.replace(o.en.trim(), () => t) : o.en;
    originals.set(node, o);
    if (node.nodeValue !== o.shown) node.nodeValue = o.shown;
  }

  function translateAll(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      if (!n.parentElement.closest('script, style, #typed-role-i18n')) translateNode(n);
    }
  }

  // Liens CV et lettre
  const cvLinks = document.querySelectorAll('a[href="CV_Roua_Achour.pdf"]');
  const clLinks = document.querySelectorAll('a[href="Cover_Letter_Roua_Achour.pdf"]');

  // Effet machine à écrire : un nouveau span remplace l'ancien
  const old = document.getElementById('typed-role');
  const typed = document.createElement('span');
  typed.id = 'typed-role-i18n';
  old.replaceWith(typed);
  let timer, r = 0, c = 0, del = false;
  function tick() {
    const word = ROLES[lang][r];
    c += del ? -1 : 1;
    typed.textContent = word.slice(0, c);
    let wait = del ? 35 : 65;
    if (!del && c >= word.length) { del = true; wait = 1500; }
    else if (del && c <= 0) { del = false; r = (r + 1) % ROLES[lang].length; wait = 400; }
    timer = setTimeout(tick, wait);
  }

  // Bouton FR / EN
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.style.cssText = 'height:44px;min-width:44px;border-radius:22px;border:1px solid var(--border);background:var(--card);color:var(--accent);font-weight:700;cursor:pointer;';
  const theme = document.getElementById('theme-icon');
  theme.parentNode.insertBefore(btn, theme);

  function apply() {
    document.documentElement.lang = lang;
    btn.textContent = lang === 'en' ? 'FR' : 'EN';
    btn.setAttribute('aria-label', lang === 'en' ? 'Passer en français' : 'Switch to English');
    cvLinks.forEach(a => a.href = FILES[lang].cv);
    clLinks.forEach(a => a.href = FILES[lang].cl);
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
      el.dataset.en = el.dataset.en || el.placeholder;
      el.placeholder = lang === 'fr' ? (FR[el.dataset.en] || el.dataset.en) : el.dataset.en;
    });
    translateAll(document.body);
    clearTimeout(timer); r = 0; c = 0; del = false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) typed.textContent = ROLES[lang][0];
    else tick();
  }

  btn.addEventListener('click', () => {
    lang = lang === 'en' ? 'fr' : 'en';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    apply();
  });

  const form = document.getElementById('contact-form');
  if (form) new MutationObserver(() => translateAll(form))
    .observe(form, { childList: true, subtree: true });

  apply();
})();