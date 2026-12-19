import { contraste, formaterContraste } from '../../partage/outils/contraste';
import { COULEURS, PAIRES } from './couleurs';

describe('contrastes des couleurs du site', () => {
  it('calcule le contraste WCAG', () => {
    expect(contraste('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(formaterContraste(contraste(COULEURS.surface, COULEURS.accent))).toBe('10,04:1');
  });

  for (const paire of PAIRES) {
    it(`${paire.usage} : au moins ${paire.minimum}`, () => {
      expect(contraste(COULEURS[paire.texte], COULEURS[paire.fond])).toBeGreaterThanOrEqual(paire.minimum);
    });
  }

  it("le bordeaux est trop sombre pour du texte sur un fond sombre (d'où le focus blanc des zones sombres)", () => {
    expect(contraste(COULEURS.accent, COULEURS.sombre)).toBeLessThan(3);
    expect(contraste(COULEURS.surface, COULEURS.sombre)).toBeGreaterThanOrEqual(3);
  });

  it('distingue la promotion (vermillon) du bordeaux d’action et du rouge de danger', () => {
    expect(COULEURS.promo).not.toBe(COULEURS.danger);
    expect(COULEURS.promo).not.toBe(COULEURS.accent);
  });
});
