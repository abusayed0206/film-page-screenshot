import puppeteer from 'puppeteer';

const source = 'https://letterboxd-embed.lrsayed.workers.dev/?username=abusayed';
const output = process.argv[2] ?? 'film.jpg';
const inGitHubActions = process.env.GITHUB_ACTIONS === 'true';
const browser = await puppeteer.launch({
  pipe: true,
  dumpio: inGitHubActions,
  args: inGitHubActions ? ['--no-sandbox', '--disable-setuid-sandbox'] : [],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });

  const response = await page.goto(source, { waitUntil: 'domcontentloaded' });
  if (!response?.ok()) {
    throw new Error(`Poster grid request failed (HTTP ${response?.status() ?? 'unknown'})`);
  }

  await page.waitForSelector('#letterboxd-embed-tc img');
  await page.waitForNetworkIdle({ timeout: 15_000 }).catch((error) => {
    if (error.name !== 'TimeoutError') throw error;
  });
  const hasLoadedPoster = await page.$eval('#letterboxd-embed-tc', (grid) =>
    Array.from(grid.querySelectorAll('img')).some((image) => image.complete && image.naturalWidth > 0),
  );
  if (!hasLoadedPoster) throw new Error('The embed grid has no loaded posters');

  await page.screenshot({ path: output, type: 'jpeg', quality: 100 });
} finally {
  await browser.close();
}
