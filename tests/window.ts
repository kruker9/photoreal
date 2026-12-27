import { fileURLToPath } from 'node:url';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import electron from 'electron';
import { _electron } from 'playwright-core';

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url));
/** Program that casts rays, as `cargo build --release` leaves it. */
export const RTX = path(`../native/target/release/photoreal-rtx${process.platform === 'win32' ? '.exe' : ''}`);

/** Opens the examples built by `npm run build` in the desktop application, without a screen or a graphics card. */
export async function openExamples(env: Record<string, string> = {}, ...options: string[]) {
  const app = await _electron.launch({
      executablePath: electron as unknown as string, // outside Electron, the package gives the path of its program
      args: [
        path('../tools/window'),
        `--game=${path('../dist')}`,
        '--window=640x360',
        // one application at a time for each folder of settings
        `--user-data-dir=${mkdtempSync(join(tmpdir(), 'photoreal-'))}`,
        '--ozone-platform=headless',
        '--no-sandbox',
        '--use-angle=swiftshader',
        '--enable-unsafe-swiftshader',
        '--ignore-gpu-blocklist',
        ...options,
      ],
      env: { ...(process.env as Record<string, string>), ...env },
      timeout: 80_000,
    }),
    page = await app.firstWindow(),
    errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && !m.text().includes('404') && errors.push(m.text()));
  // the same grain and the same dust every time
  await page.addInitScript(() => {
    let a = 1;
    Math.random = () => (a = (a * 48271) % 2147483647) / 2147483647;
  });
  return { app, page, errors };
}
