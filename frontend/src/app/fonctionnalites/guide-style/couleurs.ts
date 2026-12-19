/**
 * Valeurs des jetons de couleur (copie de `styles/_jetons.scss`) et paires texte / fond du site, pour afficher les
 * contrastes calculés sur `/guide-style` et les vérifier par un test.
 */
export const COULEURS = {
  fond: '#F6F7F8',
  surface: '#FFFFFF',
  surfaceAlt: '#EEF0F2',
  bordure: '#E4E7EB',
  bordureChamp: '#6B7480',
  texteSecondaire: '#5B6573',
  texte: '#1C2128',
  sombre: '#0E1116',
  marqueSombre: '#4A1226',
  marqueTexteSecondaire: '#E3C9D2',
  accentLeger: '#FBEFF3',
  accentDecor: '#B03A5B',
  accent: '#7A1F3D',
  accentSurvol: '#5F1730',
  succes: '#15803D',
  succesFond: '#ECF8F0',
  alerte: '#806000',
  alerteFond: '#FEF7D6',
  promo: '#C2410C',
  promoFonce: '#9A3412',
  promoFond: '#FFF1E8',
  danger: '#B91C1C',
  dangerFonce: '#991B1B',
  dangerFond: '#FDEEEE',
  info: '#475569',
  infoFond: '#F1F5F9',
  reconditionne: '#0F766E',
  reconditionneFond: '#E6F6F4',
} as const;

export type Couleur = keyof typeof COULEURS;

export interface Paire {
  usage: string;
  texte: Couleur;
  fond: Couleur;
  /** 4,5 pour du texte, 3 pour un élément d'interface (contour, anneau de focus, icône porteuse de sens). */
  minimum: 4.5 | 3;
}

export const PAIRES: Paire[] = [
  { usage: 'Texte blanc sur un bouton principal', texte: 'surface', fond: 'accent', minimum: 4.5 },
  { usage: 'Texte blanc sur un bouton survolé ou appuyé', texte: 'surface', fond: 'accentSurvol', minimum: 4.5 },
  { usage: 'Lien sur une carte blanche', texte: 'accent', fond: 'surface', minimum: 4.5 },
  { usage: 'Lien sur le fond de page', texte: 'accent', fond: 'fond', minimum: 4.5 },
  { usage: 'Texte d’accent sur un encadré ou une sélection', texte: 'accentSurvol', fond: 'accentLeger', minimum: 4.5 },
  { usage: 'Texte d’accent sur une surface grise', texte: 'accentSurvol', fond: 'surfaceAlt', minimum: 4.5 },
  { usage: 'Texte courant sur un encadré d’accent', texte: 'texte', fond: 'accentLeger', minimum: 4.5 },
  { usage: 'Anneau de focus sur le fond de page', texte: 'accent', fond: 'fond', minimum: 3 },
  // Le bordeaux est trop sombre pour se détacher d'un fond sombre : dans les zones sombres, --couleur-focus devient blanc
  { usage: 'Anneau de focus blanc sur un fond sombre', texte: 'surface', fond: 'sombre', minimum: 3 },
  { usage: 'Décor (icône, puce) sur blanc', texte: 'accentDecor', fond: 'surface', minimum: 3 },
  { usage: 'Texte blanc sur le bordeaux profond (barre supérieure, pied de page)', texte: 'surface', fond: 'marqueSombre', minimum: 4.5 },
  { usage: 'Texte secondaire sur le bordeaux profond', texte: 'marqueTexteSecondaire', fond: 'marqueSombre', minimum: 4.5 },
  { usage: 'Information', texte: 'info', fond: 'infoFond', minimum: 4.5 },
  { usage: 'Reconditionné', texte: 'reconditionne', fond: 'reconditionneFond', minimum: 4.5 },
  { usage: 'En stock', texte: 'succes', fond: 'succesFond', minimum: 4.5 },
  { usage: 'Stock faible', texte: 'alerte', fond: 'alerteFond', minimum: 4.5 },
  { usage: 'Badge de réduction', texte: 'surface', fond: 'promo', minimum: 4.5 },
  { usage: 'Promotion (prix, texte)', texte: 'promoFonce', fond: 'promoFond', minimum: 4.5 },
  { usage: 'Rupture et erreurs', texte: 'dangerFonce', fond: 'dangerFond', minimum: 4.5 },
  { usage: 'Texte blanc sur un bouton de danger', texte: 'surface', fond: 'danger', minimum: 4.5 },
];
