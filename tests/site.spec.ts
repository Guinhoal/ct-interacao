import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('dados, destinos de contato e âncoras permanecem corretos', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1, name: 'Formando vencedores dentro e fora do tatame.' })).toBeVisible();
  const units = [
    { id: 'betim', city: 'Betim', street: 'Rua Vicência Maria de Jesus, 401', neighborhood: 'Jardim da Cidade', modalities: ['Taekwondo', 'Judô'] },
    { id: 'contagem', city: 'Contagem', street: 'Rua Venceslau Braz, 21', neighborhood: 'JK', modalities: ['Taekwondo', 'Defesa Pessoal'] },
    { id: 'belo-horizonte', city: 'Belo Horizonte', street: 'Rua Ministro Oliveira Salazar, 525', neighborhood: 'Santa Mônica', modalities: ['Taekwondo', 'Muay Thai'] },
  ];
  for (const unit of units) {
    const card = page.locator(`#unidade-${unit.id}`);
    await expect(card.locator('.chips li')).toHaveText(unit.modalities);
    await expect(card.locator('address')).toContainText(unit.street);
    const contact = new URL((await card.getByRole('link', { name: /Consultar esta unidade/ }).getAttribute('href'))!);
    expect(contact.pathname).toBe('/5531972619965');
    expect(contact.searchParams.get('text')).toBe(`Olá! Tenho interesse na unidade ${unit.city} da Interação Artes Marciais. Poderiam me informar as turmas, os horários e os valores?`);
    const map = new URL((await card.getByRole('link', { name: /Como chegar/ }).getAttribute('href'))!);
    expect(map.hostname).toBe('www.google.com');
    expect(map.searchParams.get('query')).toBe(`${unit.street} — ${unit.neighborhood}, ${unit.city} — MG`);
  }
  for (const link of await page.locator('a[href*="wa.me"]').all()) {
    const url = new URL((await link.getAttribute('href'))!);
    expect(url.host).toBe('wa.me'); expect(url.pathname).toBe('/5531972619965');
    expect(url.searchParams.get('text')).toBeTruthy();
  }
  const broken = await page.locator('a[href^="#"]').evaluateAll(links => links.map(a => a.getAttribute('href')!).filter(href => !document.getElementById(href.slice(1))));
  expect(broken).toEqual([]);
  await expect(page.locator('.frzn-credit')).toHaveText('Desenvolvido pela FRZN↗');
  await expect(page.locator('.frzn-credit a')).toHaveCount(0);
  await expect(page.locator('a[href="https://www.instagram.com/interacaoartesmarcias/"]').first()).toBeAttached();
});

test('layout, fotos e fontes carregam sem erros em celular, tablet e desktop', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  for (const width of [360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 950 });
    await page.goto('./');
    await page.evaluate(async () => { document.querySelectorAll('img[loading="lazy"]').forEach(img => img.setAttribute('loading', 'eager')); await document.fonts.ready; });
    await expect.poll(() => page.locator('img:not(.photo-dialog img)').evaluateAll(images => images.every(img => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0))).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const fontReady = await page.evaluate(() => document.fonts.check('800 20px Archivo') && document.fonts.check('400 17px Figtree'));
    expect(fontReady).toBe(true);
    if (width === 390 || width === 1440) {
      await page.locator('#comunidade').scrollIntoViewIfNeeded();
      await page.locator('.community-main img').evaluate((img: HTMLImageElement) => img.decode());
      await page.locator('.community-side img').evaluate((img: HTMLImageElement) => img.decode());
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.screenshot({ path: `artifacts/site-${width}.png`, fullPage: true, animations: 'disabled' });
      await page.screenshot({ path: `artifacts/site-${width}-abertura.png`, animations: 'disabled' });
      if (width === 1440) await page.locator('#comunidade').screenshot({ path: 'artifacts/comunidade.png', animations: 'disabled' });
    }
  }
  expect(errors).toEqual([]);
});

test('menu móvel, navegação por teclado, dúvidas e ampliação das fotos', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const menu = page.locator('.menu-toggle');
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.click();
  await page.locator('.site-nav').getByRole('link', { name: 'Unidades', exact: true }).click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#unidades')).toBeFocused();
  const question = page.locator('.faq-item summary').first();
  await question.focus(); await page.keyboard.press('Enter');
  await expect(page.locator('.faq-answer').first()).toBeVisible();
  const photo = page.locator('[data-gallery]').first();
  await photo.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(photo).toBeFocused();
  await page.locator('.site-footer').scrollIntoViewIfNeeded();
  await expect(page.locator('.mobile-contact')).toHaveClass(/is-hidden/);
});

test('acessibilidade automática no desktop e no celular', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 950 });
    await page.goto('./');
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(n => n.target) }))).toEqual([]);
  }
});

test('informações e contato funcionam sem JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(baseURL!);
  await expect(page.locator('.site-nav').getByRole('link', { name: 'Unidades', exact: true })).toBeVisible();
  await expect(page.locator('.unit-card')).toHaveCount(3);
  await page.locator('.faq-item summary').first().click();
  await expect(page.locator('.faq-answer').first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await context.close();
});
