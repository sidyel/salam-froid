// Captures de la phase S2 (refonte des pages clientes) à 360, 390, 768 et 1440 px, avec contrôle du défilement
// horizontal. Lot sélectionné par LOT (cadre, vitrine, achat).
//
// Prérequis : pile de développement avec DEMO=1 (http://localhost:8098) et
//   cd infra/scripts/captures && npm install --no-save playwright-core
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const BASE = process.env.BASE ?? 'http://localhost:8098';
const SORTIE = process.env.SORTIE ?? './sorties-s2';
const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const LOT = process.env.LOT ?? 'cadre';
mkdirSync(SORTIE, { recursive: true });

const LARGEURS = [360, 390, 768, 1440];
const PAGES = {
  cadre: [['accueil', '/'], ['categorie', '/categorie/climatiseurs']],
  achat: [
    ['connexion', '/connexion'],
    ['inscription', '/inscription'],
    ['devis', '/demande-de-devis'],
    ['panier', '/panier'],
    ['commande', '/commande'],
    ['compte', '/compte'],
    ['compte-commandes', '/compte/commandes'],
    ['compte-profil', '/compte/profil'],
  ],
  vitrine: [
    ['accueil', '/'],
    ['categorie', '/categorie/climatiseurs'],
    ['produit', '/produit/samsung-split-inverter-windfree'],
    ['packs', '/packs'],
    ['installation', '/installation'],
    ['devis', '/demande-de-devis'],
  ],
};
// Le cadre (menu, tiroir, pied) n'est capturé que pour le lot « cadre »
const AVEC_CADRE = LOT === 'cadre';

// Lot « achat » : panier rempli (ajout depuis une fiche produit), commande, puis espace client connecté.
// Identifiants du client de démonstration : lus dans le .env de la racine, jamais affichés.
import { readFileSync } from 'node:fs';
const env = Object.fromEntries(
  readFileSync(new URL('../../../.env', import.meta.url), 'utf8')
    .split(/\r?\n/)
    .filter((l) => /^[A-Z_0-9]+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]),
);

let echecs = 0;
const navigateur = await chromium.launch({ executablePath: CHROME, headless: true });
for (const largeur of LARGEURS) {
  const contexte = await navigateur.newContext({ viewport: { width: largeur, height: 900 }, deviceScaleFactor: 1 });
  const page = await contexte.newPage();
  const erreurs = [];
  page.on('pageerror', (e) => erreurs.push(e.message));
  if (LOT === 'achat') {
    await page.goto(BASE + '/produit/samsung-split-inverter-windfree', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /Ajouter au panier/ }).first().click();
    await page.waitForTimeout(1500);
  }
  let connecte = false;
  for (const [nom, chemin] of PAGES[LOT] ?? []) {
    if (nom.startsWith('compte') && !connecte) {
      await page.goto(BASE + '/connexion', { waitUntil: 'networkidle' });
      await page.getByLabel(/e-mail/i).first().fill(env.DEMO_CLIENT_EMAIL);
      await page.getByLabel(/mot de passe/i).first().fill(env.DEMO_CLIENT_MOT_DE_PASSE);
      await page.getByRole('button', { name: /se connecter|connexion/i }).first().click();
      await page.waitForTimeout(2500);
      connecte = true;
    }
    const reponse = await page.goto(BASE + chemin, { waitUntil: 'networkidle' });
    if (!reponse || reponse.status() !== 200) {
      echecs++;
      console.log(`KO  ${nom} à ${largeur}px : statut HTTP ${reponse?.status()} (pile démarrée ?)`);
      continue;
    }
    await page.waitForTimeout(2500); // bandeau de consentement : affiché au premier moment d'inactivité
    const debordement = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (debordement > 0) {
      echecs++;
      console.log(`KO  défilement horizontal de ${debordement}px sur ${nom} à ${largeur}px`);
    }
    await page.screenshot({ path: `${SORTIE}/${LOT}-${nom}-${largeur}-haut.png`, fullPage: !AVEC_CADRE });
    if (!AVEC_CADRE) continue;
    if (largeur >= 1024) {
      const premiere = page.locator('.barre__entree[aria-expanded]').first();
      if (await premiere.count()) {
        await premiere.click();
        await page.waitForTimeout(400);
        await page.screenshot({ path: `${SORTIE}/${LOT}-${nom}-${largeur}-menu.png` });
        await page.mouse.move(10, 600);
      }
    } else {
      await page.locator('.principal__menu').click();
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${SORTIE}/${LOT}-${nom}-${largeur}-tiroir.png` });
      await page.locator('.tiroir__fermer').click();
    }
    // Pied de page
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${SORTIE}/${LOT}-${nom}-${largeur}-pied.png` });
  }
  if (erreurs.length) {
    echecs++;
    console.log(`KO  erreurs de page à ${largeur}px : ${erreurs.slice(0, 2).join(' | ')}`);
  }
  await contexte.close();
}
await navigateur.close();
console.log(echecs ? `${echecs} échec(s)` : 'OK : aucune erreur, aucun défilement horizontal');
process.exit(echecs ? 1 : 0);
