'use strict';

const fs = require('fs');
const path = require('path');

describe('Page d\'accueil — présence du pied de page', function () {
  const homePath = path.join(__dirname, '..', '..', 'pages', 'home.html');

  it('contient un élément <footer> dans le template', function () {
    const html = fs.readFileSync(homePath, 'utf-8');
    expect(html).toMatch(/<footer\b/);
  });

  it('contient le pied de page en signature (cs-foot-bottom)', function () {
    const html = fs.readFileSync(homePath, 'utf-8');
    expect(html).toContain('cs-foot-bottom');
    expect(html).toContain('cs-foot-top');
  });

  it('le pied de page est placé après </main> et avant </body>', function () {
    const html = fs.readFileSync(homePath, 'utf-8');
    const mainClose = html.indexOf('</main>');
    const footerOpen = html.indexOf('<footer');
    const bodyClose = html.indexOf('</body>');
    expect(mainClose).toBeGreaterThan(-1);
    expect(footerOpen).toBeGreaterThan(mainClose);
    expect(bodyClose).toBeGreaterThan(footerOpen);
  });
});