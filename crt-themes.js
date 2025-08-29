/**
 * SYSTÈME DE THÈMES CRT
 * 
 * Ce script gère les différents thèmes de couleurs pour l'effet CRT.
 * Il permet de :
 * 1. Activer automatiquement l'effet CRT au chargement de la page
 * 2. Changer entre différentes palettes de couleurs avec le bouton "theme"
 * 3. Sauvegarder le thème choisi pour le retrouver à la prochaine visite
 *
 * FONCTIONNEMENT :
 * - Le mode CRT est toujours activé (pas de mode "normal")
 * - Le bouton "theme" permet de cycler entre les différentes palettes de couleurs
 * - Les couleurs sont définies par des variables CSS qui sont modifiées dynamiquement
 */

document.addEventListener("DOMContentLoaded", function() {
  // Activer le mode CRT par défaut au chargement de la page
  // Les classes "crt-mode" et "crt" sont nécessaires pour les effets visuels
  document.body.classList.add("crt-mode");  // Applique les couleurs et styles de base
  document.body.classList.add("crt");       // Ajoute l'effet scanline et flicker
  
  // Sauvegarder l'état CRT comme actif dans le localStorage du navigateur
  // Cette étape est maintenue pour compatibilité, bien que le mode CRT soit toujours actif
  window.localStorage.setItem('crt-mode', 'true');
  
  /**
   * DÉFINITION DES PALETTES DE COULEURS
   * 
   * Chaque palette contient :
   * - name: le nom du thème qui sera affiché dans le bouton
   * - background: couleur d'arrière-plan (#RRGGBB)
   * - text: couleur principale du texte
   * - link: couleur des liens et boutons
   * - subtitle: couleur utilisée pour les sous-titres
   * 
   * Vous pouvez ajouter, supprimer ou modifier ces thèmes selon vos préférences.
   * Il suffit de respecter la structure de l'objet avec les 5 propriétés.
   */
  const crtThemes = [
    { 
      name: "Terminal vert",  // Thème vert classique, comme les anciens terminaux
      background: "#001100",  // Fond noir-vert très sombre
      text: "#00ff41",        // Texte vert fluo
      link: "#ffff00",        // Liens en jaune
      subtitle: "#00cc33"     // Sous-titres en vert plus doux
    },
    { 
      name: "Terminal bleu",  // Thème bleu, style écrans IBM
      background: "#000033",  // Fond bleu très sombre
      text: "#4466ff",        // Texte bleu lumineux
      link: "#ff9900",        // Liens en orange
      subtitle: "#33aaff"     // Sous-titres en bleu clair
    },
    { 
      name: "Terminal ambre", // Thème ambre, comme les vieux moniteurs monochrome
      background: "#1a0900",  // Fond marron très sombre
      text: "#ffb000",        // Texte ambre/orange
      link: "#ff6a00",        // Liens en orange vif
      subtitle: "#ffd500"     // Sous-titres en jaune
    },
    { 
      name: "Terminal rétro", // Thème monochrome gris
      background: "#222222",  // Fond gris foncé
      text: "#dddddd",        // Texte blanc cassé
      link: "#ff6666",        // Liens en rouge-rose
      subtitle: "#aaaaaa"     // Sous-titres en gris
    }
  ];
  
  let currentThemeIndex = 0;
  
  // Appliquer le thème initial
  applyTheme(crtThemes[currentThemeIndex]);
  
  /**
   * GESTION DU BOUTON DE THÈME
   * 
   * Cette partie configure le bouton "theme" pour permettre
   * de cycler entre les différentes palettes de couleurs CRT.
   * 
   * Fonctionnalités :
   * - Met à jour le texte du bouton avec le nom du thème actuel
   * - Cycle entre les thèmes disponibles à chaque clic
   * - Sauvegarde le thème choisi dans localStorage
   * - Ajoute une animation de transition lors du changement
   */
  const themeButton = document.getElementById("theme-switch");
  if (themeButton) {
    // Mise à jour initiale du texte du bouton avec le nom du thème
    themeButton.textContent = "theme: " + crtThemes[currentThemeIndex].name;
    
    // Gestionnaire d'événement pour le clic sur le bouton
    themeButton.addEventListener("click", function() {
      // Passer au thème suivant dans la liste (boucle quand on atteint la fin)
      currentThemeIndex = (currentThemeIndex + 1) % crtThemes.length;
      
      // Appliquer le nouveau thème sélectionné
      applyTheme(crtThemes[currentThemeIndex]);
      
      // Sauvegarder l'index du thème actuel dans localStorage
      window.localStorage.setItem('current-crt-theme', currentThemeIndex);
      
      // Mettre à jour le texte du bouton avec le nom du nouveau thème
      themeButton.textContent = "theme: " + crtThemes[currentThemeIndex].name;
      
      // Animation de transition: ajouter une classe temporaire
      document.body.classList.add("theme-transition");
      
      // Retirer la classe après la fin de la transition (600ms)
      setTimeout(function() {
        document.body.classList.remove("theme-transition");
      }, 600);
    });
  }
  
  /**
   * GESTION DU BOUTON CRT
   * 
   * Comme le mode CRT est désormais toujours actif,
   * nous masquons simplement le bouton CRT qui n'est plus nécessaire.
   * 
   * Alternatives commentées:
   * - Option 1 (actuelle): Masquer complètement le bouton
   * - Option 2: Réutiliser le bouton pour une autre fonction
   *   (décommentez le code ci-dessous si vous préférez cette option)
   */
  const crtButton = document.getElementById("crt-switch");
  if (crtButton) {
    // Option 1: Cacher complètement le bouton puisqu'il n'est plus nécessaire
    crtButton.style.display = "none";
    
    /* Option 2: Transformer le bouton en sélecteur de thème alternatif
    // Décommentez ce bloc pour utiliser cette option
    crtButton.innerHTML = "colors";
    crtButton.setAttribute("title", "Change color scheme");
    crtButton.addEventListener("click", function() {
      currentThemeIndex = (currentThemeIndex + 1) % crtThemes.length;
      applyTheme(crtThemes[currentThemeIndex]);
    });
    */
  }
  
  /**
   * FONCTION POUR APPLIQUER UN THÈME
   * 
   * Cette fonction prend un objet thème et applique ses couleurs
   * aux variables CSS qui contrôlent l'apparence du site.
   * 
   * Elle met à jour :
   * 1. Les variables spécifiques CRT (--crt-*)
   * 2. Les variables générales (--*) pour compatibilité avec le reste du code
   * 
   * @param {Object} theme - L'objet thème à appliquer
   */
  function applyTheme(theme) {
    // Application des couleurs aux variables CSS spécifiques au mode CRT
    document.documentElement.style.setProperty('--crt-background-color', theme.background);
    document.documentElement.style.setProperty('--crt-text-color', theme.text);
    document.documentElement.style.setProperty('--crt-link-color', theme.link);
    document.documentElement.style.setProperty('--crt-subtitle-color', theme.subtitle);
    
    // Mise à jour des variables CSS générales pour compatibilité
    // Cela assure que tout le site utilise les mêmes couleurs
    document.documentElement.style.setProperty('--background-color', theme.background);
    document.documentElement.style.setProperty('--text-color', theme.text);
    document.documentElement.style.setProperty('--link-color', theme.link);
    document.documentElement.style.setProperty('--subtitle-color', theme.subtitle);
  }
  
  /**
   * CHARGEMENT DU THÈME SAUVEGARDÉ
   * 
   * Récupère le dernier thème choisi par l'utilisateur depuis le localStorage.
   * Si aucun thème n'a été sauvegardé, le premier thème de la liste est utilisé.
   * 
   * Le try/catch permet de gérer les erreurs potentielles
   * (navigateur privé, localStorage désactivé, etc.)
   */
  try {
    // Tenter de récupérer l'index du thème sauvegardé
    const savedThemeIndex = window.localStorage.getItem('current-crt-theme');
    
    // Si un thème a été sauvegardé, l'utiliser
    if (savedThemeIndex !== null) {
      currentThemeIndex = parseInt(savedThemeIndex);
    }
    
    // Toujours appliquer un thème, qu'il soit sauvegardé ou par défaut
    applyTheme(crtThemes[currentThemeIndex]);
  } catch (e) {
    // En cas d'erreur, continuer avec le thème par défaut
    console.debug("Impossible de charger le thème sauvegardé. Utilisation du thème par défaut.");
    applyTheme(crtThemes[0]);
  }
});
