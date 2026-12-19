# 0022 — Salam Froid : projet indépendant issu de la boutique d'électroménager

Statut : **décidé** (demande du propriétaire, 2026-12-19). Salam Froid est un **autre client** : même boutique
d'électroménager, de climatisation et de froid, mêmes fonctionnalités, mais **un projet entièrement nouveau**.

## Indépendance
- **Dépôt neuf** `sidyel/salam-froid` (public, historique neuf : un commit initial issu du code de
  `boutique-electromenager`). Aucun lien avec l'historique, les serveurs, les comptes (e-mails, médias, paiements,
  publicité) ni le quota des autres boutiques. Les dépôts `boutique-electromenager`, `boutique-informatique` et
  `infra-serveur` ne sont pas modifiés d'ici.
- **Identifiants propres** pour pouvoir tourner sur le même poste qu'une autre boutique (une pile à la fois) : projet Docker
  `salamfroid`, base `salamfroid`, cookies `sf_`, clés Redis `salamfroid:`, dossiers Cloudinary `salamfroid`, ports 8098 /
  8458 / 8045 / 1045 / 5452 / 6399 / 6400 / 8100 / 4220 / 4020. Les noms internes (`sn.boutique`, `bi-`) sont conservés.
- Nom par défaut « Salam Froid » (migration `V63`, réglable ensuite dans l'admin). L'empreinte du mot de passe d'exemple de
  développement (`salamfroid-dev`) est recalculée (`VerificationMotsDePasseDeDeveloppement`).

## Ce qui change : l'interface cliente seulement
- **Palette bordeaux** `#7a1f3d` (10,0:1 avec du blanc) ; promotion en vermillon `#c2410c`, erreurs et danger en rouge,
  reconditionné en vert-bleu. Jetons dans `frontend/src/styles/_jetons.scss`, seule source des couleurs.
- **Titres en Bricolage Grotesque** (auto-hébergée, licence OFL).
- **Disposition des pages clientes refaite**, en trois lots (S2) : cadre (en-tête, bande de catégories bordeaux, tiroir,
  pied de page avec bande d'appel au devis), vitrine (accueil, listes, cartes, fiche produit), achat et compte (panier,
  commande, suivi, authentification, compte, devis). Gabarits et styles seulement : aucun composant, aucune donnée, aucun
  suivi publicitaire ni aucune règle SEO ne change.
- **Dans les zones sombres** (barre supérieure, pied de page, bande de catégories), `--couleur-focus` devient blanc : le
  bordeaux n'y serait pas visible.

## Ce qui ne change pas
- **Fonctionnalités, API, base de données, tests** : identiques.
- **Administration, connexion de l'équipe, invitation, espace technicien** : gardent leur palette bleue et Space Grotesk, figées
  par `frontend/src/styles/_palette-interne.scss` (variables redéfinies sur les racines `bi-cadre-admin`,
  `bi-connexion-equipe`, `bi-invitation`, `bi-espace-technicien`). Les e-mails sont en bordeaux.

## Héritage documentaire
Les ADR 0001 à 0021 viennent du projet d'origine. Les ADR 0020 (serveur commun, abandonné) et 0021 (boutique autonome, un
serveur par boutique) s'appliquent à Salam Froid comme **boutique autonome sur son propre serveur** ; ce qui concerne la
boutique informatique ou le dépôt `infra-serveur` est sans objet ici. Dimensionnement recommandé inchangé : 4 vCPU, 8 Go,
80 Go (ADR 0021), à vérifier sur la préproduction réelle.
