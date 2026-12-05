/* =========================================================
   ☠️ THE PAIN MD — MAIN SCRIPT
   Global language system + navigation intro + live statistics
   ========================================================= */

(() => {
  "use strict";

  const LANGUAGE_KEY = "pain-md-language";
  const ENTERED_KEY = "pain-md-entered";

  /* =========================================================
     1. TRANSLATIONS
     ========================================================= */

  const translations = {
    "HOME": "ACCUEIL",
    "ABOUT": "À PROPOS",
    "SUPPORT": "ASSISTANCE",
    "HELP": "AIDE",
    "FILES": "FICHIERS",
    "DEPLOY": "DÉPLOIEMENT",
    "SESSION": "SESSION",

    "WELCOME TO": "BIENVENUE SUR",
    "ENTER THE PAIN MD": "ENTRER SUR THE PAIN MD",
    "OFFICIAL PLATFORM": "PLATEFORME OFFICIELLE",
    "WHATSAPP MULTI-DEVICE PLATFORM": "PLATEFORME WHATSAPP MULTI-APPAREILS",

    "A powerful WhatsApp bot experience. Connect your WhatsApp account and explore THE PAIN MD.":
      "Une expérience puissante avec un bot WhatsApp. Connectez votre compte WhatsApp et découvrez THE PAIN MD.",

    "Your gateway to THE PAIN MD. Connect your WhatsApp session, explore deployment resources, access support and discover everything available on the platform.":
      "Bienvenue sur THE PAIN MD. Connectez votre session WhatsApp, consultez les ressources de déploiement, accédez à l'assistance et découvrez les fonctionnalités de la plateforme.",

    "Built to make your bot experience simple, connected and accessible.":
      "Conçu pour rendre votre expérience avec le bot simple, connectée et accessible.",

    "EXPLORE THE PLATFORM": "DÉCOUVRIR LA PLATEFORME",
    "Everything you need to use THE PAIN MD.":
      "Tout ce dont vous avez besoin pour utiliser THE PAIN MD.",

    "THE PAIN MD SESSION": "SESSION THE PAIN MD",
    "Connect WhatsApp using a QR Code or Pairing Code.":
      "Connectez WhatsApp avec un QR code ou un code d'association.",

    "DEPLOY THE PAIN MD": "DÉPLOYER THE PAIN MD",
    "Learn about hosting and deploying your bot.":
      "Découvrez l'hébergement et le déploiement de votre bot.",

    "THE PAIN MD SUPPORT": "ASSISTANCE THE PAIN MD",
    "Find official support and community information.":
      "Retrouvez l'assistance officielle et les informations de la communauté.",

    "THE PAIN MD FILE": "FICHIERS THE PAIN MD",
    "Find project files and available resources.":
      "Retrouvez les fichiers du projet et les ressources disponibles.",

    "HELP WITH THE PAIN MD": "AIDE THE PAIN MD",
    "Read instructions and common questions.":
      "Consultez les instructions et les questions fréquentes.",

    "ABOUT THE PAIN MD": "À PROPOS DE THE PAIN MD",
    "Discover the platform and its session system.":
      "Découvrez la plateforme et son système de sessions.",

    "OPEN PAGE →": "OUVRIR LA PAGE →",
    "START SESSION": "DÉMARRER UNE SESSION",
    "CONNECT NOW": "SE CONNECTER",
    "READY TO CONNECT?": "PRÊT À VOUS CONNECTER ?",
    "YOUR WHATSAPP.": "VOTRE WHATSAPP.",
    "YOUR EXPERIENCE.": "VOTRE EXPÉRIENCE.",

    "DISCOVER THE PROJECT": "DÉCOUVRIR LE PROJET",
    "Learn about the platform and its purpose.":
      "Découvrez la plateforme et son objectif.",
    "OUR VISION": "NOTRE VISION",
    "SESSION PRIVACY": "CONFIDENTIALITÉ DES SESSIONS",
    "PROJECT STATUS": "ÉTAT DU PROJET",
    "SECURITY": "SÉCURITÉ",
    "PRIVACY": "CONFIDENTIALITÉ",

    "HOSTING INFORMATION": "INFORMATIONS SUR L'HÉBERGEMENT",
    "Everything required to keep the bot running.":
      "Tout ce qui est nécessaire pour faire fonctionner le bot.",
    "BOT DEPLOYMENT": "DÉPLOIEMENT DU BOT",
    "DEPLOYMENT STATUS": "ÉTAT DU DÉPLOIEMENT",
    "HOSTING": "HÉBERGEMENT",
    "DATABASE": "BASE DE DONNÉES",
    "ENVIRONMENT": "ENVIRONNEMENT",

    "PROJECT RESOURCES": "RESSOURCES DU PROJET",
    "Official project files and resources.":
      "Fichiers et ressources officiels du projet.",
    "FILE LIBRARY": "BIBLIOTHÈQUE DE FICHIERS",
    "NO FILES AVAILABLE YET": "AUCUN FICHIER DISPONIBLE POUR LE MOMENT",
    "Official downloads will appear here.":
      "Les téléchargements officiels apparaîtront ici.",

    "HELP CENTER": "CENTRE D'AIDE",
    "Find answers to common questions.":
      "Trouvez des réponses aux questions fréquentes.",
    "FREQUENTLY ASKED QUESTIONS": "QUESTIONS FRÉQUENTES",
    "How do I connect my WhatsApp?": "Comment connecter mon WhatsApp ?",
    "Do I need to create an account?": "Dois-je créer un compte ?",
    "Will my session be saved permanently?": "Ma session sera-t-elle conservée ?",
    "Why is my QR Code not appearing?": "Pourquoi mon QR code ne s'affiche-t-il pas ?",
    "Can I use the website on my phone?": "Puis-je utiliser le site sur mon téléphone ?",

    "WE ARE HERE TO HELP": "NOUS SOMMES LÀ POUR VOUS AIDER",
    "Official community and project updates.":
      "Communauté officielle et actualités du projet.",
    "OFFICIAL COMMUNITY": "COMMUNAUTÉ OFFICIELLE",
    "SUPPORT CONTACT": "CONTACT D'ASSISTANCE",
    "OPEN WHATSAPP CHANNEL ↗": "OUVRIR LE CANAL WHATSAPP ↗",

    "WHATSAPP CONNECTION": "CONNEXION WHATSAPP",
    "Choose how you want to connect your WhatsApp account.":
      "Choisissez comment vous souhaitez connecter votre compte WhatsApp.",
    "SELECT YOUR METHOD": "CHOISISSEZ VOTRE MÉTHODE",
    "QR CODE": "QR CODE",
    "PAIRING CODE": "CODE D'ASSOCIATION",
    "Connect by scanning a QR Code with WhatsApp.":
      "Connectez-vous en scannant un QR code avec WhatsApp.",
    "Connect using your WhatsApp phone number.":
      "Connectez-vous avec votre numéro de téléphone WhatsApp.",
    "CONTINUE →": "CONTINUER →",

    "SCAN YOUR QR CODE": "SCANNER VOTRE QR CODE",
    "GENERATE QR CODE": "GÉNÉRER LE QR CODE",
    "QR CODE WILL APPEAR HERE": "LE QR CODE APPARAÎTRA ICI",
    "GENERATE YOUR CODE": "GÉNÉRER VOTRE CODE",
    "WHATSAPP PHONE NUMBER": "NUMÉRO DE TÉLÉPHONE WHATSAPP",
    "REQUEST PAIRING CODE": "DEMANDER UN CODE D'ASSOCIATION",
    "YOUR PAIRING CODE": "VOTRE CODE D'ASSOCIATION",
    "COPY CODE": "COPIER LE CODE",

    "HOW TO SCAN": "COMMENT SCANNER",
    "HOW TO CONNECT": "COMMENT SE CONNECTER",
    "IMPORTANT": "IMPORTANT",
    "NOTE": "REMARQUE",

    "WAITING FOR BACKEND": "EN ATTENTE DU BACKEND",
    "WAITING FOR QR CODE": "EN ATTENTE DU QR CODE",
    "QR CODE READY": "QR CODE PRÊT",
    "WAITING FOR PAIRING": "EN ATTENTE DE L'ASSOCIATION",
    "PAIRING CODE READY": "CODE D'ASSOCIATION PRÊT",
    "CONNECTING TO WHATSAPP": "CONNEXION À WHATSAPP",
    "BOT CONNECTED": "BOT CONNECTÉ",
    "BOT ONLINE": "BOT EN LIGNE",
    "SESSION STATUS": "ÉTAT DE LA SESSION",
    "SESSION ENDED": "SESSION TERMINÉE",
    "CONNECTION FAILED": "ÉCHEC DE LA CONNEXION",
    "CONNECTION INTERRUPTED — RECONNECTING":
      "CONNEXION INTERROMPUE — RECONNEXION EN COURS",

    "STARTING SESSION...": "DÉMARRAGE DE LA SESSION...",
    "STARTING SESSION": "DÉMARRAGE DE LA SESSION",
    "START NEW SESSION": "DÉMARRER UNE NOUVELLE SESSION",
    "GENERATING QR CODE": "GÉNÉRATION DU QR CODE",
    "QR CODE NOT AVAILABLE": "QR CODE INDISPONIBLE",
    "REFRESH QR CODE": "ACTUALISER LE QR CODE",
    "QR CODE REFRESHED": "QR CODE ACTUALISÉ",
    "TRY AGAIN": "RÉESSAYER",
    "REQUEST FAILED": "ÉCHEC DE LA DEMANDE",
    "CREATING SESSION": "CRÉATION DE LA SESSION",
    "ERROR": "ERREUR",
    "INVALID NUMBER": "NUMÉRO INVALIDE",
    "INVALID PHONE NUMBER": "NUMÉRO DE TÉLÉPHONE INVALIDE",

    "LOG OUT AND DELETE SESSION": "DÉCONNECTER ET SUPPRIMER LA SESSION",
    "SESSION LOGGED OUT": "SESSION DÉCONNECTÉE",
    "BACK TO SESSION": "RETOUR À LA SESSION",
    "← BACK TO HOME": "← RETOUR À L'ACCUEIL",
    "← BACK TO SESSION": "← RETOUR À LA SESSION",

    "TOTAL SESSIONS": "SESSIONS CRÉÉES",
    "ACTIVE SESSIONS": "SESSIONS ACTIVES",
    "LIVE STATISTICS": "STATISTIQUES EN DIRECT",
    "STATISTICS UNAVAILABLE": "STATISTIQUES INDISPONIBLES",
    "LOADING STATISTICS...": "CHARGEMENT DES STATISTIQUES...",

    "All rights reserved.": "Tous droits réservés.",
    "POWERED BY": "PROPULSÉ PAR",

    "Pairing code copied.": "Code d'association copié.",
    "Copy unavailable. Select and copy the code manually.":
      "Copie indisponible. Sélectionnez et copiez le code manuellement.",
    "The session has been logged out.":
      "La session a été déconnectée.",
    "Enter a valid number with country code.":
      "Saisissez un numéro valide avec l'indicatif du pays.",
    "Enter this code in WhatsApp Linked Devices.":
      "Saisissez ce code dans Appareils connectés sur WhatsApp.",

    "THE PAIN MD | Home": "THE PAIN MD | Accueil",
    "THE PAIN MD | About": "THE PAIN MD | À propos",
    "THE PAIN MD | Deploy": "THE PAIN MD | Déploiement",
    "THE PAIN MD | Files": "THE PAIN MD | Fichiers",
    "THE PAIN MD | Help": "THE PAIN MD | Aide",
    "THE PAIN MD | Session": "THE PAIN MD | Session",
    "THE PAIN MD | Support": "THE PAIN MD | Assistance",
    "THE PAIN MD | QR Code": "THE PAIN MD | QR code",
    "THE PAIN MD | Pairing Code": "THE PAIN MD | Code d'association"
  };

  const reverseTranslations = {};

  Object.entries(translations).forEach(([english, french]) => {
    reverseTranslations[french] = english;
  });

  /* =========================================================
     2. LANGUAGE MANAGEMENT
     ========================================================= */

  function getSavedLanguage() {
    try {
      return localStorage.getItem(LANGUAGE_KEY) === "fr" ? "fr" : "en";
    } catch {
      return "en";
    }
  }

  let currentLanguage = getSavedLanguage();

  function translateText(value, language = currentLanguage) {
    if (!value) return value;

    const leading = value.match(/^\s*/)?.[0] || "";
    const trailing = value.match(/\s*$/)?.[0] || "";

    const core = value.slice(
      leading.length,
      value.length - trailing.length
    );

    if (!core) return value;

    const translated = language === "fr"
      ? translations[core] || core
      : reverseTranslations[core] || core;

    return leading + translated + trailing;
  }

  function translateNode(root, language = currentLanguage) {
    if (!root) return;

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT
    );

    const nodes = [];

    while (walker.nextNode()) {
      nodes.push(walker.currentNode);
    }

    nodes.forEach(node => {
      const parent = node.parentElement;

      if (
        !parent ||
        parent.closest(
          "script, style, textarea, input, code, pre, " +
          ".brand, .footer-brand, .startup-logo, " +
          ".welcome-emblem, [data-no-translate], " +
          "[data-language], [data-lang]"
        )
      ) {
        return;
      }

      node.nodeValue = translateText(node.nodeValue, language);
    });

    if (root.nodeType === Node.ELEMENT_NODE) {
      root.querySelectorAll(
        "[placeholder], [title], [aria-label]"
      ).forEach(element => {
        ["placeholder", "title", "aria-label"].forEach(attribute => {
          const value = element.getAttribute(attribute);

          if (value) {
            element.setAttribute(
              attribute,
              translateText(value, language)
            );
          }
        });
      });
    }
  }

  function setLanguage(language) {
    currentLanguage = language === "fr" ? "fr" : "en";

    try {
      localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    } catch {}

    document.documentElement.lang = currentLanguage;

    translateNode(document.body, currentLanguage);

    document.title = translateText(
      document.title,
      currentLanguage
    );

    document.querySelectorAll(
      "[data-language], [data-lang], #language-en, #language-fr"
    ).forEach(button => {
      const buttonLanguage =
        button.dataset.language ||
        button.dataset.lang ||
        (button.id === "language-fr" ? "fr" : null) ||
        (button.id === "language-en" ? "en" : null);

      if (!buttonLanguage) return;

      const selected = buttonLanguage === currentLanguage;

      button.classList.toggle("is-selected", selected);
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  /* =========================================================
     3. LANGUAGE BUTTONS
     ========================================================= */

  function createLanguageSwitch(className) {
    const wrapper = document.createElement("div");

    wrapper.className = className;

    wrapper.innerHTML = `
      <button type="button" data-language="en" data-no-translate="true">
        🇬🇧 EN
      </button>
      <button type="button" data-language="fr" data-no-translate="true">
        🇫🇷 FR
      </button>
    `;

    return wrapper;
  }

  function installLanguageControls() {
    const navbar = document.querySelector(".navbar");

    if (
      navbar &&
      !navbar.querySelector(".pain-language-switch")
    ) {
      navbar.appendChild(
        createLanguageSwitch(
          "pain-language-switch pain-nav-language"
        )
      );
    }

    const welcomeCard = document.querySelector(".welcome-card");

    if (
      welcomeCard &&
      !welcomeCard.querySelector(".pain-welcome-language")
    ) {
      const switcher = createLanguageSwitch(
        "pain-language-switch pain-welcome-language"
      );

      const topLine = welcomeCard.querySelector(".welcome-topline");

      if (topLine) {
        topLine.insertAdjacentElement("afterend", switcher);
      } else {
        welcomeCard.prepend(switcher);
      }
    }
  }

  function installLanguageClickHandler() {
    document.addEventListener("click", event => {
      const button = event.target.closest(
        "[data-language], [data-lang], #language-en, #language-fr"
      );

      if (!button) return;

      let language =
        button.dataset.language ||
        button.dataset.lang;

      if (!language && button.id === "language-fr") {
        language = "fr";
      }

      if (!language && button.id === "language-en") {
        language = "en";
      }

      if (!language) {
        const label = button.textContent.trim().toLowerCase();

        if (/^(🇫🇷\s*)?(fr|français|french)$/.test(label)) {
          language = "fr";
        }

        if (/^(🇬🇧\s*)?(gb|en|english|anglais)$/.test(label)) {
          language = "en";
        }
      }

      if (language === "fr" || language === "en") {
        event.preventDefault();
        event.stopPropagation();
        setLanguage(language);
      }
    }, true);
  }

  function installLanguageStyles() {
    if (document.getElementById("pain-language-styles")) return;

    const style = document.createElement("style");

    style.id = "pain-language-styles";

    style.textContent = `
      .pain-language-switch {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        position: relative;
        z-index: 100;
        pointer-events: auto;
      }

      .pain-language-switch button {
        position: relative;
        z-index: 101;
        pointer-events: auto;
        touch-action: manipulation;
        cursor: pointer;
        background: rgba(255,255,255,.05);
        border: 1px solid rgba(255,255,255,.18);
        color: #fff;
        padding: 7px 10px;
        border-radius: 7px;
        font-family: inherit;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 1px;
        transition: .2s;
      }

      .pain-language-switch button.is-selected,
      .pain-language-switch button.active {
        background: rgba(190,25,45,.22);
        border-color: #e52b45;
        color: #fff;
        box-shadow: 0 0 12px rgba(229,43,69,.25);
      }

      .pain-welcome-language {
        margin: 14px auto 18px;
      }

      /* Pendant l'accueil, cacher UNIQUEMENT les petits boutons de la navbar.
         Les boutons EN / FR du bas de la carte de bienvenue restent visibles. */
      body.pain-welcome-active .navbar .pain-language-switch,
      body.pain-welcome-active .navbar [data-language],
      body.pain-welcome-active .navbar [data-lang],
      body.pain-welcome-active .navbar #language-en,
      body.pain-welcome-active .navbar #language-fr {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }

      /* Ne jamais masquer le sélecteur placé en bas de la bienvenue. */
      body.pain-welcome-active #welcome-screen .pain-welcome-language,
      body.pain-welcome-active .welcome-card .pain-welcome-language {
        display: flex !important;
        visibility: visible !important;
        pointer-events: auto !important;
      }

      @media(max-width:700px) {
        .navbar .pain-language-switch {
          margin-left: auto;
          margin-right: 8px;
        }

        .pain-language-switch button {
          padding: 6px 8px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  /* =========================================================
     4. LIVE STATISTICS
     ========================================================= */

  let statisticsTimer = null;

  async function loadStatistics() {
    const totalElement = document.getElementById("total-sessions");
    const activeElement = document.getElementById("active-sessions");
    const statusElement = document.getElementById("stats-status");

    if (!totalElement && !activeElement) return;

    try {
      const response = await fetch("/api/v1/stats", {
        method: "GET",
        cache: "no-store",
        headers: {
          "Accept": "application/json"
        }
      });

      if (!response.ok) {
        throw new Error("Statistics unavailable");
      }

      const data = await response.json();

      if (totalElement) {
        totalElement.textContent =
          Number(data.totalSessionsCreated || 0).toLocaleString(
            currentLanguage === "fr" ? "fr-FR" : "en-US"
          );
      }

      if (activeElement) {
        activeElement.textContent =
          Number(data.activeSessions || 0).toLocaleString(
            currentLanguage === "fr" ? "fr-FR" : "en-US"
          );
      }

      if (statusElement) {
        statusElement.textContent =
          currentLanguage === "fr"
            ? "STATISTIQUES EN DIRECT"
            : "LIVE STATISTICS";
      }

    } catch (error) {
      if (statusElement) {
        statusElement.textContent =
          currentLanguage === "fr"
            ? "STATISTIQUES INDISPONIBLES"
            : "STATISTICS UNAVAILABLE";
      }
    }
  }

  function startStatistics() {
    loadStatistics();

    if (statisticsTimer) {
      clearInterval(statisticsTimer);
    }

    statisticsTimer = setInterval(loadStatistics, 30000);
  }

  /* =========================================================
     5. HOMEPAGE INTRODUCTION
     ========================================================= */

  function initializeHomepage() {
    const startup = document.getElementById("startup-screen");
    const welcome = document.getElementById("welcome-screen");
    const home = document.getElementById("site-home");
    const enterButton = document.getElementById("enter-site");

    if (!startup || !welcome || !home || !enterButton) {
      if (home) {
        home.hidden = false;
        startStatistics();
      }

      return;
    }

    let alreadyEntered = false;
    let isReload = false;

    try {
      alreadyEntered =
        sessionStorage.getItem(ENTERED_KEY) === "1";
    } catch {}

    try {
      const navigation = performance.getEntriesByType("navigation")[0];
      isReload = navigation?.type === "reload";
    } catch {}

    /*
      First visit: show introduction.
      Refresh homepage: show introduction.
      Return to homepage from another page: skip introduction.
    */

    const showIntroduction = !alreadyEntered || isReload;

    if (!showIntroduction) {
      startup.hidden = true;
      welcome.hidden = true;
      home.hidden = false;

      document.body.classList.remove(
        "pain-welcome-active",
        "intro-active"
      );

      startStatistics();
      return;
    }

    document.body.classList.add("pain-welcome-active");
    startup.hidden = false;
    welcome.hidden = true;
    home.hidden = true;

    window.setTimeout(() => {
      startup.classList.add("is-leaving");

      window.setTimeout(() => {
        startup.hidden = true;
        welcome.hidden = false;
        document.body.classList.add("pain-welcome-active");
      }, 1000);

    }, 4000);

    enterButton.addEventListener("click", () => {
      try {
        sessionStorage.setItem(ENTERED_KEY, "1");
      } catch {}

      welcome.hidden = true;
      home.hidden = false;

      /* Après ENTER, les contrôles de langue de la navbar réapparaissent. */
      document.body.classList.remove(
        "pain-welcome-active",
        "intro-active"
      );

      window.scrollTo({
        top: 0,
        behavior: "auto"
      });

      startStatistics();
    });
  }

  /* =========================================================
     6. INITIALIZATION
     ========================================================= */

  document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".current-year").forEach(element => {
      element.textContent = new Date().getFullYear();
    });

    installLanguageStyles();
    installLanguageControls();
    installLanguageClickHandler();

    setLanguage(currentLanguage);

    /*
      Translate new content created dynamically,
      including QR and Pair Code status messages.
    */

    const observer = new MutationObserver(records => {
      records.forEach(record => {

        if (record.type === "characterData") {
          const translated = translateText(
            record.target.nodeValue,
            currentLanguage
          );

          if (translated !== record.target.nodeValue) {
            record.target.nodeValue = translated;
          }

          return;
        }

        record.addedNodes.forEach(node => {

          if (node.nodeType === Node.TEXT_NODE) {
            const translated = translateText(
              node.nodeValue,
              currentLanguage
            );

            if (translated !== node.nodeValue) {
              node.nodeValue = translated;
            }

          } else if (node.nodeType === Node.ELEMENT_NODE) {
            translateNode(node, currentLanguage);
          }

        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });

    initializeHomepage();
  });

  /* =========================================================
     7. PUBLIC LANGUAGE API
     ========================================================= */

  window.PainI18n = {
    get language() {
      return currentLanguage;
    },

    setLanguage,

    t(value) {
      return translateText(value, currentLanguage);
    }
  };

})();
