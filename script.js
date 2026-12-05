
/* =========================================================
   THE PAIN MD — GLOBAL LANGUAGE SYSTEM
   English / Français
   ========================================================= */

(() => {
  "use strict";

  const STORAGE_KEY = "pain-md-language";

  const translations = {
    /* GLOBAL */
    "SYSTEM INITIALIZATION": "INITIALISATION DU SYSTÈME",
    "POWERING UP THE EXPERIENCE": "PRÉPARATION DE L’EXPÉRIENCE",
    "OFFICIAL PLATFORM": "PLATEFORME OFFICIELLE",
    "WHATSAPP MULTI-DEVICE PLATFORM": "PLATEFORME WHATSAPP MULTI-APPAREILS",
    "HOME": "ACCUEIL",
    "ABOUT": "À PROPOS",
    "SUPPORT": "ASSISTANCE",
    "CONNECT BOT": "CONNECTER LE BOT",
    "SESSION": "SESSION",
    "DEPLOY": "DÉPLOIEMENT",
    "FILES": "FICHIERS",
    "HELP": "AIDE",
    "BOT": "BOT",
    "OUR": "NOTRE",
    "SERVICES": "SERVICES",
    "OFFICIAL": "OFFICIEL",
    "COMMUNITY": "COMMUNAUTÉ",
    "STATUS": "ÉTAT",
    "SECURITY": "SÉCURITÉ",
    "VISION": "VISION",
    "PRIVACY": "CONFIDENTIALITÉ",
    "HOSTING": "HÉBERGEMENT",
    "DATABASE": "BASE DE DONNÉES",
    "ENVIRONMENT": "ENVIRONNEMENT",
    "NODE.JS": "NODE.JS",
    "CODE": "CODE",
    "METHOD": "MÉTHODE",
    "YOUR": "VOTRE",
    "SELECT": "SÉLECTIONNER",
    "GENERATE": "GÉNÉRER",
    "PAIRING": "ASSOCIATION",
    "LIBRARY": "BIBLIOTHÈQUE",
    "FILE": "FICHIER",

    /* WELCOME */
    "WELCOME TO": "BIENVENUE SUR",
    "Your gateway to THE PAIN MD. Connect your WhatsApp session, explore deployment resources, access support and discover everything available on the platform.":
      "Bienvenue sur THE PAIN MD. Connectez votre session WhatsApp, consultez les ressources de déploiement, accédez à l’assistance et découvrez les fonctionnalités de la plateforme.",
    "Built to make your bot experience simple, connected and accessible.":
      "Conçu pour rendre votre expérience avec le bot simple, connectée et accessible.",
    "ENTER THE PAIN MD": "ENTRER SUR THE PAIN MD",
    "— POWERED BY THE PAIN —": "— PROPULSÉ PAR THE PAIN —",

    /* HOMEPAGE */
    "A powerful WhatsApp bot experience. Connect your WhatsApp account and explore THE PAIN MD.":
      "Une expérience puissante avec un bot WhatsApp. Connectez votre compte WhatsApp et découvrez THE PAIN MD.",
    "START SESSION": "DÉMARRER UNE SESSION",
    "EXPLORE": "DÉCOUVRIR",
    "EXPLORE THE PLATFORM": "DÉCOUVRIR LA PLATEFORME",
    "Everything you need to use THE PAIN MD.":
      "Tout ce dont vous avez besoin pour utiliser THE PAIN MD.",
    "THE PAIN MD SESSION": "SESSION THE PAIN MD",
    "Connect WhatsApp using a QR Code or Pairing Code.":
      "Connectez WhatsApp avec un QR code ou un code d’association.",
    "OPEN PAGE →": "OUVRIR LA PAGE →",
    "DEPLOY THE PAIN MD": "DÉPLOYER THE PAIN MD",
    "Learn about hosting and deploying your bot.":
      "Découvrez l’hébergement et le déploiement de votre bot.",
    "THE PAIN MD SUPPORT": "ASSISTANCE THE PAIN MD",
    "Find official support and community information.":
      "Retrouvez l’assistance officielle et les informations de la communauté.",
    "THE PAIN MD FILE": "FICHIERS THE PAIN MD",
    "Find project files and available resources.":
      "Retrouvez les fichiers du projet et les ressources disponibles.",
    "HELP WITH THE PAIN MD": "AIDE THE PAIN MD",
    "Read instructions and common questions.":
      "Consultez les instructions et les questions fréquentes.",
    "ABOUT THE PAIN MD": "À PROPOS DE THE PAIN MD",
    "Discover the platform and its session system.":
      "Découvrez la plateforme et son système de sessions.",
    "READY TO CONNECT?": "PRÊT À VOUS CONNECTER ?",
    "YOUR WHATSAPP.": "VOTRE WHATSAPP.",
    "YOUR EXPERIENCE.": "VOTRE EXPÉRIENCE.",
    "Start a new THE PAIN MD session.":
      "Démarrez une nouvelle session THE PAIN MD.",
    "CONNECT NOW": "SE CONNECTER",

    /* ABOUT */
    "DISCOVER THE PROJECT": "DÉCOUVRIR LE PROJET",
    "Learn about the platform and its purpose.":
      "Découvrez la plateforme et son objectif.",
    "OUR VISION": "NOTRE VISION",
    "Build a clean, accessible and reliable platform with a simple connection experience.":
      "Créer une plateforme claire, accessible et fiable, avec une expérience de connexion simple.",
    "SESSION PRIVACY": "CONFIDENTIALITÉ DES SESSIONS",
    "The backend will keep an authenticated session active on the server even when the phone is offline or the website is closed. It will remove that session only after an explicit logout or a definitive WhatsApp logout.":
      "Le serveur maintient une session authentifiée même lorsque le téléphone est hors ligne ou que le site est fermé. La session est supprimée uniquement après une déconnexion volontaire ou une déconnexion définitive de WhatsApp.",
    "PROJECT STATUS": "ÉTAT DU PROJET",
    "This website is the frontend interface. Backend connection and WhatsApp session generation still need to be integrated and tested.":
      "Ce site constitue l’interface frontend. La connexion au backend et la création des sessions WhatsApp doivent encore être intégrées et testées.",

    /* DEPLOY */
    "HOSTING INFORMATION": "INFORMATIONS SUR L’HÉBERGEMENT",
    "Everything required to keep the bot running.":
      "Tout ce qui est nécessaire pour faire fonctionner le bot.",
    "BOT DEPLOYMENT": "DÉPLOIEMENT DU BOT",
    "THE PAIN MD requires a compatible Node.js environment, project dependencies and a backend service.":
      "THE PAIN MD nécessite un environnement Node.js compatible, les dépendances du projet et un service backend.",
    "A hosting service is required to run the backend.":
      "Un service d’hébergement est nécessaire pour exécuter le backend.",
    "The backend uses PostgreSQL for active session records.":
      "Le backend utilise PostgreSQL pour enregistrer les sessions.",
    "Private environment variables must be configured securely.":
      "Les variables d’environnement privées doivent être configurées de manière sécurisée.",
    "DEPLOYMENT STATUS": "ÉTAT DU DÉPLOIEMENT",
    "Backend integration and testing must be completed before automated deployment is available.":
      "L’intégration et les tests du backend doivent être terminés avant que le déploiement automatisé soit disponible.",

    /* FILES */
    "PROJECT RESOURCES": "RESSOURCES DU PROJET",
    "Official project files and resources.":
      "Fichiers et ressources officiels du projet.",
    "FILE LIBRARY": "BIBLIOTHÈQUE DE FICHIERS",
    "Official project resources will be published here when they are ready.":
      "Les ressources officielles du projet seront publiées ici lorsqu’elles seront prêtes.",
    "NO FILES AVAILABLE YET": "AUCUN FICHIER DISPONIBLE POUR LE MOMENT",
    "Official downloads will appear here.":
      "Les téléchargements officiels apparaîtront ici.",
    "SECURITY NOTICE": "AVIS DE SÉCURITÉ",
    "Only download project files from official sources. Never publish private session credentials or environment secrets.":
      "Téléchargez uniquement les fichiers du projet depuis les sources officielles. Ne publiez jamais les identifiants privés de session ni les secrets d’environnement.",

    /* HELP */
    "HELP CENTER": "CENTRE D’AIDE",
    "Find answers to common questions.":
      "Trouvez des réponses aux questions fréquentes.",
    "FREQUENTLY ASKED QUESTIONS": "QUESTIONS FRÉQUENTES",
    "How do I connect my WhatsApp?": "Comment connecter mon WhatsApp ?",
    "Open the Session page, choose QR Code or Pairing Code and follow the instructions. Actual connection requires the backend service.":
      "Ouvrez la page Session, choisissez QR code ou Code d’association, puis suivez les instructions. La connexion nécessite le service backend.",
    "Do I need to create an account?": "Dois-je créer un compte ?",
    "No website account or password is planned for accessing the platform.":
      "Aucun compte ni mot de passe de site n’est nécessaire pour accéder à la plateforme.",
    "Will my session be saved permanently?": "Ma session sera-t-elle conservée ?",
    "Closing the website or taking your phone offline does not end an active bot session. The server keeps it running and attempts to reconnect after temporary network interruptions. Authentication data is deleted only after an explicit logout or a definitive WhatsApp logout.":
      "Fermer le site ou mettre votre téléphone hors ligne ne met pas fin à une session active. Le serveur la maintient et tente de se reconnecter après une interruption temporaire du réseau. Les données d’authentification sont supprimées uniquement après une déconnexion volontaire ou une déconnexion définitive de WhatsApp.",
    "Why is my QR Code not appearing?": "Pourquoi mon QR code ne s’affiche-t-il pas ?",
    "QR generation requires the backend service. The frontend alone cannot create a WhatsApp session.":
      "La génération du QR code nécessite le service backend. Le frontend seul ne peut pas créer une session WhatsApp.",
    "Can I use the website on my phone?": "Puis-je utiliser le site sur mon téléphone ?",
    "Yes. The interface is responsive and adapts to mobile screens.":
      "Oui. L’interface est adaptative et convient aux écrans mobiles.",

    /* SUPPORT */
    "WE ARE HERE TO HELP": "NOUS SOMMES LÀ POUR VOUS AIDER",
    "Official community and project updates.":
      "Communauté officielle et actualités du projet.",
    "OFFICIAL COMMUNITY": "COMMUNAUTÉ OFFICIELLE",
    "Follow the official THE PAIN MD channel for announcements and updates.":
      "Suivez le canal officiel THE PAIN MD pour recevoir les annonces et les actualités.",
    "OPEN WHATSAPP CHANNEL ↗": "OUVRIR LE CANAL WHATSAPP ↗",
    "SUPPORT CONTACT": "CONTACT D’ASSISTANCE",
    "Additional official support contacts will be added here when configured.":
      "D’autres contacts officiels d’assistance seront ajoutés ici lorsqu’ils seront configurés.",

    /* SESSION */
    "WHATSAPP CONNECTION": "CONNEXION WHATSAPP",
    "Choose how you want to connect your WhatsApp account.":
      "Choisissez comment vous souhaitez connecter votre compte WhatsApp.",
    "SELECT YOUR METHOD": "CHOISISSEZ VOTRE MÉTHODE",
    "Choose one of the available connection methods below.":
      "Choisissez l’une des méthodes de connexion disponibles ci-dessous.",
    "QR CODE": "QR CODE",
    "PAIRING CODE": "CODE D’ASSOCIATION",
    "Connect by scanning a QR Code with WhatsApp.":
      "Connectez-vous en scannant un QR code avec WhatsApp.",
    "Connect using your WhatsApp phone number.":
      "Connectez-vous avec votre numéro de téléphone WhatsApp.",
    "CONTINUE →": "CONTINUER →",
    "TEMPORARY SESSION": "SESSION PERSISTANTE",
    "A session remains active when you close the website or your phone goes offline. Its data is deleted only after an explicit logout or a definitive WhatsApp logout.":
      "Une session reste active lorsque vous fermez le site ou que votre téléphone passe hors ligne. Ses données sont supprimées uniquement après une déconnexion volontaire ou une déconnexion définitive de WhatsApp.",

    /* QR */
    "Generate a QR Code and scan it using WhatsApp.":
      "Générez un QR code et scannez-le avec WhatsApp.",
    "SCAN YOUR QR CODE": "SCANNER VOTRE QR CODE",
    "Select the button below to request a new QR Code.":
      "Sélectionnez le bouton ci-dessous pour demander un nouveau QR code.",
    "QR CODE WILL APPEAR HERE": "LE QR CODE APPARAÎTRA ICI",
    "GENERATE QR CODE": "GÉNÉRER LE QR CODE",
    "WAITING FOR BACKEND": "EN ATTENTE DU BACKEND",
    "LOG OUT AND DELETE SESSION": "DÉCONNECTER ET SUPPRIMER LA SESSION",
    "HOW TO SCAN": "COMMENT SCANNER",
    "Open WhatsApp → Linked devices → Link a device → Scan the QR Code.":
      "Ouvrez WhatsApp → Appareils connectés → Connecter un appareil → Scannez le QR code.",
    "NOTE": "REMARQUE",
    "The QR Code can only be generated after the backend API is connected. Never share your QR Code with another person.":
      "Le QR code peut être généré uniquement lorsque l’API backend est connectée. Ne partagez jamais votre QR code avec une autre personne.",

    /* PAIRING */
    "Connect your WhatsApp account using your phone number.":
      "Connectez votre compte WhatsApp à l’aide de votre numéro de téléphone.",
    "GENERATE YOUR CODE": "GÉNÉRER VOTRE CODE",
    "WHATSAPP PHONE NUMBER": "NUMÉRO DE TÉLÉPHONE WHATSAPP",
    "Enter your number with country code, without spaces.":
      "Saisissez votre numéro avec l’indicatif du pays, sans espaces.",
    "REQUEST PAIRING CODE": "DEMANDER UN CODE D’ASSOCIATION",
    "YOUR PAIRING CODE": "VOTRE CODE D’ASSOCIATION",
    "Your code will appear here.": "Votre code apparaîtra ici.",
    "COPY CODE": "COPIER LE CODE",
    "HOW TO CONNECT": "COMMENT SE CONNECTER",
    "WhatsApp → Linked devices → Link a device → Link with phone number.":
      "WhatsApp → Appareils connectés → Connecter un appareil → Associer avec un numéro de téléphone.",
    "IMPORTANT": "IMPORTANT",
    "Never share your pairing code with another person. The real code requires the backend service.":
      "Ne partagez jamais votre code d’association avec une autre personne. Le véritable code nécessite le service backend.",

    /* DYNAMIC SESSION MESSAGES */
    "READY TO START A SESSION": "PRÊT À DÉMARRER UNE SESSION",
    "STARTING SESSION...": "DÉMARRAGE DE LA SESSION...",
    "STARTING SESSION": "DÉMARRAGE DE LA SESSION",
    "START NEW SESSION": "DÉMARRER UNE NOUVELLE SESSION",
    "REQUEST NEW PAIRING CODE": "DEMANDER UN NOUVEAU CODE D’ASSOCIATION",
    "BOT CONNECTED": "BOT CONNECTÉ",
    "BOT ONLINE": "BOT EN LIGNE",
    "CONTACTING SESSION SERVICE": "CONTACT DU SERVICE DE SESSION",
    "CONTACTING THE SESSION SERVICE...": "CONNEXION AU SERVICE DE SESSION...",
    "GENERATING QR CODE": "GÉNÉRATION DU QR CODE",
    "QR CODE NOT AVAILABLE": "QR CODE INDISPONIBLE",
    "TRY AGAIN": "RÉESSAYER",
    "REFRESH QR CODE": "ACTUALISER LE QR CODE",
    "QR CODE REFRESHED": "QR CODE ACTUALISÉ",
    "SESSION LOGGED OUT": "SESSION DÉCONNECTÉE",
    "INVALID NUMBER": "NUMÉRO INVALIDE",
    "Enter a valid number with country code.":
      "Saisissez un numéro valide avec l’indicatif du pays.",
    "INVALID PHONE NUMBER": "NUMÉRO DE TÉLÉPHONE INVALIDE",
    "Enter this code in WhatsApp Linked Devices.":
      "Saisissez ce code dans Appareils connectés sur WhatsApp.",
    "WhatsApp is connected. The bot can now run on the server.":
      "WhatsApp est connecté. Le bot peut maintenant fonctionner sur le serveur.",
    "This session has ended. Start a new session to connect again.":
      "Cette session est terminée. Démarrez une nouvelle session pour vous reconnecter.",
    "CREATING SESSION": "CRÉATION DE LA SESSION",
    "REQUEST FAILED": "ÉCHEC DE LA DEMANDE",
    "ERROR": "ERREUR",
    "Pairing code copied.": "Code d’association copié.",
    "Copy unavailable. Select and copy the code manually.":
      "Copie indisponible. Sélectionnez et copiez le code manuellement.",
    "The session has been logged out.": "La session a été déconnectée.",
    "Log out this WhatsApp session? The bot will stop and its authentication data will be deleted.":
      "Déconnecter cette session WhatsApp ? Le bot sera arrêté et ses données d’authentification seront supprimées.",
    "The server took too long to respond. Your WhatsApp session was not automatically deleted.":
      "Le serveur a mis trop de temps à répondre. Votre session WhatsApp n’a pas été supprimée automatiquement.",
    "Cannot reach the server. Check your connection. Your active session is not automatically deleted.":
      "Impossible de joindre le serveur. Vérifiez votre connexion. Votre session active n’est pas supprimée automatiquement.",

    /* SESSION STATES */
    "WAITING FOR QR CODE": "EN ATTENTE DU QR CODE",
    "QR CODE READY": "QR CODE PRÊT",
    "WAITING FOR PAIRING": "EN ATTENTE DE L’ASSOCIATION",
    "PAIRING CODE READY": "CODE D’ASSOCIATION PRÊT",
    "CONNECTING TO WHATSAPP": "CONNEXION À WHATSAPP",
    "WHATSAPP CONNECTED — BOT ONLINE": "WHATSAPP CONNECTÉ — BOT EN LIGNE",
    "CONNECTION INTERRUPTED — RECONNECTING": "CONNEXION INTERROMPUE — RECONNEXION EN COURS",
    "SESSION ENDED": "SESSION TERMINÉE",
    "CONNECTION FAILED": "ÉCHEC DE LA CONNEXION",
    "SESSION STATUS": "ÉTAT DE LA SESSION",

    /* NAVIGATION AND FOOTER */
    "← BACK TO HOME": "← RETOUR À L’ACCUEIL",
    "← BACK TO SESSION": "← RETOUR À LA SESSION",
    "BACK TO SESSION": "RETOUR À LA SESSION",
    "POWERED BY": "PROPULSÉ PAR",
    "All rights reserved.": "Tous droits réservés.",
    "THE PAIN MD. All rights reserved.": "THE PAIN MD. Tous droits réservés.",

    /* PAGE TITLES */
    "THE PAIN MD | Home": "THE PAIN MD | Accueil",
    "THE PAIN MD | About": "THE PAIN MD | À propos",
    "THE PAIN MD | Deploy": "THE PAIN MD | Déploiement",
    "THE PAIN MD | Files": "THE PAIN MD | Fichiers",
    "THE PAIN MD | Help": "THE PAIN MD | Aide",
    "THE PAIN MD | Session": "THE PAIN MD | Session",
    "THE PAIN MD | Support": "THE PAIN MD | Assistance",
    "THE PAIN MD | QR Code": "THE PAIN MD | QR code",
    "THE PAIN MD | Pairing Code": "THE PAIN MD | Code d’association"
  };

  const reverseTranslations = Object.fromEntries(
    Object.entries(translations).map(([english, french]) => [french, english])
  );

  function getSavedLanguage() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "fr" ? "fr" : "en";
    } catch {
      return "en";
    }
  }

  let currentLanguage = getSavedLanguage();

  function translateText(value, language = currentLanguage) {
    const leading = value.match(/^\s*/)?.[0] || "";
    const trailing = value.match(/\s*$/)?.[0] || "";
    const core = value.slice(leading.length, value.length - trailing.length);

    if (!core) return value;

    const translated = language === "fr"
      ? (translations[core] || core)
      : (reverseTranslations[core] || core);

    return leading + translated + trailing;
  }

  function translateNode(root, language = currentLanguage) {
    if (!root) return;

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT
    );

    const textNodes = [];

    while (walker.nextNode()) {
      textNodes.push(walker.currentNode);
    }

    textNodes.forEach(node => {
      const parent = node.parentElement;

      if (
        parent?.closest(
          "script,style,textarea,input,code,.brand,.footer-brand,.startup-logo,.welcome-emblem"
        )
      ) {
        return;
      }

      node.nodeValue = translateText(node.nodeValue, language);
    });

    if (root.nodeType === Node.ELEMENT_NODE) {
      root.querySelectorAll(
        "[placeholder],[title],[aria-label]"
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
      localStorage.setItem(STORAGE_KEY, currentLanguage);
    } catch {}

    document.documentElement.lang = currentLanguage;

    translateNode(document.body, currentLanguage);

    document.title = translateText(
      document.title,
      currentLanguage
    );

    document.querySelectorAll("[data-language]").forEach(button => {
      const selected = button.dataset.language === currentLanguage;

      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function createLanguageSwitch(className = "pain-language-switch") {
    const wrapper = document.createElement("div");

    wrapper.className = className;
    wrapper.setAttribute(
      "aria-label",
      "Choose language / Choisir la langue"
    );

    wrapper.innerHTML = `
      <button type="button" data-language="en">EN</button>
      <button type="button" data-language="fr">FR</button>
    `;

    wrapper.querySelectorAll("[data-language]").forEach(button => {
      button.addEventListener("click", () => {
        setLanguage(button.dataset.language);
      });
    });

    return wrapper;
  }

  function installLanguageControls() {
    const navbar = document.querySelector(".navbar");

    if (
      navbar &&
      !navbar.querySelector(".pain-language-switch")
    ) {
      navbar.appendChild(createLanguageSwitch());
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

  function installLanguageStyles() {
    if (document.getElementById("pain-language-styles")) return;

    const style = document.createElement("style");

    style.id = "pain-language-styles";

    style.textContent = `
      .pain-language-switch {
        display: flex;
        align-items: center;
        gap: 5px;
        margin-left: 12px;
        z-index: 5;
      }

      .pain-language-switch button {
        background: rgba(255,255,255,.05);
        border: 1px solid rgba(255,255,255,.18);
        color: #fff;
        padding: 7px 10px;
        border-radius: 7px;
        font-family: inherit;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 1px;
        cursor: pointer;
        transition: .2s;
      }

      .pain-language-switch button.is-selected {
        background: rgba(190,25,45,.22);
        border-color: #e52b45;
        color: #fff;
        box-shadow: 0 0 12px rgba(229,43,69,.25);
      }

      .pain-welcome-language {
        justify-content: center;
        margin: 14px auto 18px;
      }

      @media(max-width:700px) {
        .navbar .pain-language-switch {
          margin-left: auto;
          margin-right: 8px;
        }

        .navbar {
          flex-wrap: wrap;
        }

        .pain-language-switch button {
          padding: 6px 8px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".current-year").forEach(element => {
      element.textContent = new Date().getFullYear();
    });

    installLanguageStyles();
    installLanguageControls();
    setLanguage(currentLanguage);

    /* Translate content added later by QR and Pair scripts. */
    const observer = new MutationObserver(records => {
      records.forEach(record => {
        if (record.type === "characterData") {
          const next = translateText(record.target.nodeValue);

          if (next !== record.target.nodeValue) {
            record.target.nodeValue = next;
          }

          return;
        }

        record.addedNodes.forEach(node => {
          if (node.nodeType === Node.TEXT_NODE) {
            node.nodeValue = translateText(node.nodeValue);
          } else if (node.nodeType === Node.ELEMENT_NODE) {
            translateNode(node);
          }
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });

    /* Keep the existing intro animation unchanged. */
    const startup = document.getElementById("startup-screen");
    const welcome = document.getElementById("welcome-screen");
    const home = document.getElementById("site-home");
    const enter = document.getElementById("enter-site");

    if (!startup || !welcome || !home || !enter) {
      if (home) home.hidden = false;
      return;
    }

    window.setTimeout(() => {
      startup.classList.add("is-leaving");

      window.setTimeout(() => {
        startup.hidden = true;
        welcome.hidden = false;
      }, 1000);
    }, 4000);

    enter.addEventListener("click", () => {
      welcome.hidden = true;
      home.hidden = false;

      document.body.classList.remove("intro-active");

      window.scrollTo({
        top: 0,
        behavior: "auto"
      });
    });
  });

  window.PainI18n = {
    get language() {
      return currentLanguage;
    },

    setLanguage,

    t(value) {
      return translateText(value);
    }
  };
})();
