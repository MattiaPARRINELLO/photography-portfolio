'use strict';

const fs = require('fs');
const path = require('path');

describe('home-sheet.js — pied de page toujours visible', function () {
  const scriptPath = path.join(__dirname, '..', '..', 'dist', 'js', 'home-sheet.js');
  let source;

  beforeAll(function () {
    source = fs.readFileSync(scriptPath, 'utf-8');
  });

  it('anime le pied avec un déclenchement atteignable en bas de page', function () {
    expect(source).toContain('.cs-foot-top, .cs-foot-bottom');
    expect(source).toContain('start: "top bottom"');
  });

  it('ne masque pas le pied tant que l\'animation n\'a pas démarré (immediateRender: false)', function () {
    // Le bloc d'animation du pied doit contenir immediateRender: false pour
    // éviter qu'un ScrollTrigger qui ne se déclenche jamais laisse le pied
    // à autoAlpha: 0.
    const footerBlockMatch = source.match(/toArray\("\.cs-foot-top, \.cs-foot-bottom"\)[\s\S]*?\}\);/);
    expect(footerBlockMatch).not.toBeNull();
    expect(footerBlockMatch[0]).toContain('immediateRender: false');
  });

  it('le pied n\'est plus dans la liste animée avec le seuil top 92%', function () {
    const generalListMatch = source.match(/toArray\(\s*"\.cs-h2, \.cs-statement[\s\S]*?"\s*\)/);
    if (generalListMatch) {
      expect(generalListMatch[0]).not.toContain('cs-footer');
      expect(generalListMatch[0]).not.toContain('cs-foot');
    }
  });
});