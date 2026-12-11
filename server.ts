import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_SITE_URL = 'https://seoulmaterial.com';

function getConfiguredSiteOrigin(): string {
  const candidate = (process.env.SITE_URL || '').trim();
  if (candidate) {
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Fallback to default canonical origin if SITE_URL is invalid
    }
  }
  return DEFAULT_SITE_URL;
}

function buildNotFoundHtml(siteOrigin: string): string {
  return `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>페이지를 찾을 수 없습니다 | VINIX</title>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <style>
      body { margin: 0; font-family: "Noto Sans KR", -apple-system, BlinkMacSystemFont, sans-serif; background: #F6F3EC; color: #242424; display: flex; min-height: 100vh; align-items: center; justify-content: center; padding: 24px; }
      main { max-width: 520px; background: #FFFFFF; border: 1px solid #D8C7AE; padding: 40px 32px; }
      h1 { margin: 0 0 12px; font-size: 28px; color: #172333; }
      p { margin: 0 0 24px; font-size: 17px; line-height: 1.7; color: #4A463F; }
      a { display: inline-block; padding: 14px 24px; background: #172333; color: #F6F3EC; text-decoration: none; font-weight: 600; font-size: 16px; }
    </style>
  </head>
  <body>
    <main>
      <h1>페이지를 찾을 수 없습니다 (404)</h1>
      <p>요청하신 경로는 존재하지 않거나 이동되었습니다. VINIX 공식 제품 정보 메인 페이지에서 안내 내용을 확인하실 수 있습니다.</p>
      <a href="${siteOrigin}/">메인 페이지로 이동</a>
    </main>
  </body>
</html>`;
}

function isViteInternalOrAssetRequest(reqPath: string, publicDir: string): boolean {
  if (
    reqPath.startsWith('/@vite/') ||
    reqPath.startsWith('/@fs/') ||
    reqPath.startsWith('/@id/') ||
    reqPath.startsWith('/@react-refresh') ||
    reqPath.startsWith('/src/') ||
    reqPath.startsWith('/node_modules/') ||
    reqPath.startsWith('/assets/')
  ) {
    return true;
  }

  const safeRel = reqPath.replace(/^\/+/, '');
  if (!safeRel) return false;

  const publicFile = path.resolve(publicDir, safeRel);
  if (publicFile.startsWith(publicDir + path.sep) && fs.existsSync(publicFile) && fs.statSync(publicFile).isFile()) {
    return true;
  }

  return false;
}

async function startServer() {
  const app = express();
  const siteOrigin = getConfiguredSiteOrigin();
  const isProduction = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');
  const publicDir = path.resolve(__dirname, 'public');

  // Canonicalize /index.html to /
  app.get('/index.html', (_req: Request, res: Response) => {
    res.redirect(301, '/');
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(express.static(publicDir, { index: false }));

    app.get('/__temp_download_zip', (_req: Request, res: Response) => {
      const zipPath = '/tmp/vinix-vibe-clean.zip';
      if (!fs.existsSync(zipPath)) {
        res.status(404).send('ZIP not found');
        return;
      }
      res.setHeader('Cache-Control', 'no-store');
      res.download(zipPath, 'vinix-vibe-clean.zip');
    });

    app.get('/', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, template);
        const { render } = (await vite.ssrLoadModule('/src/entry-server.tsx')) as {
          render: () => string;
        };
        const html = transformed.replace(
          '<div id="root"></div>',
          `<div id="root">${render()}</div>`
        );
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });

    app.use((req: Request, res: Response, next: NextFunction) => {
      if (isViteInternalOrAssetRequest(req.path, publicDir)) {
        return vite.middlewares(req, res, next);
      }
      res
        .status(404)
        .set({ 'Content-Type': 'text/html; charset=utf-8' })
        .send(buildNotFoundHtml(siteOrigin));
    });
  } else {
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir, { index: false }));

      app.get('/', (_req: Request, res: Response) => {
        res.status(200).sendFile(path.join(distDir, 'index.html'));
      });
    }

    app.use((_req: Request, res: Response) => {
      res
        .status(404)
        .set({ 'Content-Type': 'text/html; charset=utf-8' })
        .send(buildNotFoundHtml(siteOrigin));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`VINIX server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
