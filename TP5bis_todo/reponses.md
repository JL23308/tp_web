# TP5bis - Réponses

## Données métier / préférences utilisateur

- Données métier : les tâches (texte, faite ou non). C'est le contenu de l'application.
- Préférences : thème sombre et lecture facilitée. Ça ne change que l'affichage, pas les données.

## localStorage ou cookies ?

- localStorage : reste dans le navigateur, n'est jamais envoyé au serveur, environ 5 Mo,
  pas de date d'expiration. Pratique pour les tâches et les préférences d'une appli
  qui tourne seulement côté client.
- Cookies : très petits (environ 4 Ko), envoyés au serveur à chaque requête, ont une
  date d'expiration (max-age / expires). Utile si le serveur doit connaître la préférence
  (par ex. renvoyer directement la page en thème sombre) ou pour la connexion.

Dans l'appli les tâches et les préférences sont dans le localStorage. Le thème est aussi
copié dans un cookie `theme` (30 jours) pour montrer l'utilisation de setCookie / getCookie /
deleteCookie. Mettre les tâches dans un cookie serait une mauvaise idée : trop gros et
renvoyé au serveur pour rien à chaque requête.

## Pourquoi JSON.stringify() et JSON.parse() ?

localStorage ne stocke que des chaînes de caractères. Si on fait
`localStorage.setItem('taches', taches)` on obtient `"[object Object],[object Object]"`
et on perd les données. JSON.stringify transforme le tableau d'objets en texte JSON,
et JSON.parse fait l'inverse à la lecture. Le `|| []` sert au premier lancement quand
il n'y a encore rien (getItem renvoie null, JSON.parse(null) renvoie null).

Pareil pour les booléens : `'false'` est une chaîne non vide donc vaut true dans un if,
d'où la comparaison `localStorage.getItem('dyslexie') === 'true'`.
