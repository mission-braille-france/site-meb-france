# MEB France

Sofian assure la réalisation du site. Corinne fournit les textes et les valide avec l’association. Répondre en français simple et, pour les manipulations, donner une action à la fois, réalisable au clavier avec NVDA ou VoiceOver.

## État du projet au 24 novembre 2026

Le site public est [meb-france.org](https://meb-france.org/). Son code se trouve sur `main` dans le [dépôt GitHub](https://github.com/mission-braille-france/site-meb-france). GitHub Pages héberge le site à la racine du domaine. La mention « version de travail » a été retirée du site. Vérifier l’état de `main` avant toute modification si le dossier courant ne contient pas le dépôt.

La palette principale associe le violet profond, l’ivoire et l’or. L’accueil met en avant le titre « La MEB, au plus proche de vous », la phrase « Grandir dans la foi, partager et vivre la fraternité. » et la citation de Jean 17:21, avec sa référence et son crédit.

Les bulletins de don et d’adhésion transmettent les réponses via Formspree après relecture. Le formulaire de contact permet l’envoi direct. Les cotisations et les dons se règlent uniquement par virement bancaire, sans choix de mode de paiement. Les bulletins servent à transmettre une demande d’adhésion ou une intention de don et ne déclenchent ni paiement ni prélèvement. Utiliser des réponses simulées lors des tests locaux et automatisés.

Les statuts ont leur propre page, liée depuis les bulletins. La version fournie comporte des mentions à compléter et reste à valider par l’association. La brochure et le RIB sont téléchargeables en PDF.

## Lettre d’information

Au début de chaque session consacrée à la newsletter, lire le [guide de la lettre d’information](docs/newsletter.md). Dans Brevo, renseigner l’identifiant de l’expéditeur actif, le nom affiché « Association MEB France » et l’adresse de réponse `contact@meb-france.org`. Vérifier le nom, l’adresse d’envoi et l’adresse de réponse dans le brouillon enregistré avant d’obtenir son empreinte. Utiliser la liste « Newsletter MEB France » (n° 3) pour tout envoi réel, y compris les lettres de test. Afficher par défaut l’aperçu rendu directement dans le chat, avec le texte intégral en Markdown pour la lecture au lecteur d’écran et le lien du brouillon Brevo. Présenter le nom de la liste et le dernier nombre de destinataires connu s’il est disponible, avec le contexte du décompte et sans afficher d’adresses. Consulter à nouveau le nombre ou les membres de la liste uniquement sur demande explicite. Après cet aperçu, attendre l’accord explicite de Sofian ou de Corinne pour l’envoi de cette version à cette liste, puis utiliser le workflow manuel Brevo. Éviter de rouvrir l’éditeur Brevo entre la vérification et l’envoi. Demander un nouvel accord si le contenu ou les réglages de la campagne changent. Si seul l’horodatage du brouillon change, vérifier que le contenu et les réglages correspondent à la version approuvée, puis utiliser la nouvelle empreinte avec l’accord déjà donné. Après confirmation de l’envoi, archiver le numéro sur le site, publier sur `main` et vérifier la page publique.

Pour les prochaines newsletters, ne pas ajouter de caractères invisibles de remplissage après le pré-header ou le texte d’aperçu (espaces insécables, caractères zéro largeur, traits d’union conditionnels ou séquences similaires). Le pré-header doit rester propre et lisible par les lecteurs d’écran. Ajouter le logo de la MEB France dans le message, avec un texte alternatif explicite et accessible.

## Développement et accessibilité

Astro 4 génère un site statique. Les pages Markdown sont dans `src/content/pages/` et leur schéma est dans `src/content/config.ts`. La mise en page se trouve dans `src/layouts/Base.astro` et `src/styles/global.css`. Pagefind est indexé à la construction. L’aperçu ZIP possède une recherche hors ligne.

Conserver l’ordre de navigation actuel, avec la recherche après « Contact », le lien d’évitement comme premier lien, un titre de niveau 1, les repères, les intitulés explicites et le texte alternatif du logo. Employer les contrôles HTML natifs et conserver un focus visible.

Le panneau « Réglages d’affichage » propose le thème de l’appareil, les thèmes clair et sombre, ainsi que les thèmes « Sépia » et « Jaune sur noir », inspirés de la personnalisation des couleurs de Confort de lecture. Chaque thème a un contraste standard et un contraste maximal. Le panneau permet aussi de choisir la police, l’espacement, la taille du texte jusqu’à 200 % et l’option « Lignes courtes » pour les articles. Le navigateur conserve les choix. Préserver les couleurs forcées du système, la visibilité du réglage actif après un changement et le retour du focus à la fermeture.

Vérifier avec `pnpm run check`, `pnpm run build:review` et `node scripts/verify.mjs --review`. Les contrôles automatisés couvrent la structure, les liens, les contrastes, la recherche et les bulletins simulés. Pour un changement d’affichage, tester aussi le clavier et la mise en page à 320 pixels de large avec le texte à 200 % et l’espacement « Très aéré ». Les essais complets avec un lecteur d’écran restent à confirmer par Sofian et Corinne.

Faire valider les contenus par l’association avant de lever leur statut de brouillon. Le dépôt est public. Ne pas y ajouter de secrets ni de données privées. Pour une modification du site publiée sur `main`, contrôler le déploiement GitHub Actions et le résultat à l’adresse publique.


## Audience des newsletters

Le groupe destinataire doit être indiqué explicitement pour chaque newsletter avant sa préparation et son envoi. Ne pas déduire le groupe à partir d’un envoi précédent.

Pour l’envoi exceptionnel de Noël 2026, l’audience est l’union dédoublonnée des listes Brevo « groupe de prière » (ID 4) et « Newsletter MEB France » (ID 3). Chaque adresse ne doit recevoir le message qu’une seule fois.

Les lettres régulières et les lettres de test utilisent uniquement la liste explicitement demandée. Si aucun groupe n’est indiqué, demander une précision avant de préparer l’envoi.
