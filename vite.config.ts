import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import type { VercelRequest, VercelResponse } from '@vercel/node';

type ApiHandler = (req: VercelRequest, res: VercelResponse) => Promise<void>;

/**
 * DEV ONLY: serves /api/submit-report from api/submit-report.ts inside `npm run dev`,
 * so the full flow works locally without `vercel dev`. Not part of the production build.
 */
function localApi(): Plugin {
  return {
    name: 'local-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/submit-report', (req, res, next) => {
        void (async () => {
          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(chunk as Buffer);
          const raw = Buffer.concat(chunks).toString('utf8');
          let body: unknown = raw || undefined;
          try {
            body = raw ? (JSON.parse(raw) as unknown) : undefined;
          } catch {
            // leave as raw string; the handler rejects it with 400
          }

          const vercelReq = Object.assign(req, { body, query: {}, cookies: {} });
          const vercelRes = Object.assign(res, {
            status(code: number) {
              res.statusCode = code;
              return vercelRes;
            },
            json(data: unknown) {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(data));
              return vercelRes;
            },
          });

          const mod = (await server.ssrLoadModule('/api/submit-report.ts')) as { default: ApiHandler };
          await mod.default(
            vercelReq as unknown as VercelRequest,
            vercelRes as unknown as VercelResponse,
          );
        })().catch(next);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Expose only the server-side N8N_* vars from .env / .env.local to the dev API.
  const env = loadEnv(mode, process.cwd(), 'N8N_');
  for (const [key, value] of Object.entries(env)) process.env[key] ??= value;

  return {
    plugins: [react(), tailwindcss(), localApi()],
  };
});
