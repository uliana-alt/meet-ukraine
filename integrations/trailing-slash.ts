import type { AstroIntegration } from 'astro';

/**
 * GitHub Pages opens an address typed without the last slash by itself.
 * This makes the local site do the same instead of showing an error.
 */
export default function trailingSlash(): AstroIntegration {
  return {
    name: 'trailing-slash',
    hooks: {
      'astro:server:setup': ({ server }) => {
        const redirect = (
          request: { url?: string; headers: { accept?: string } },
          response: {
            writeHead: (status: number, headers: { Location: string }) => void;
            end: () => void;
          },
          next: () => void,
        ) => {
          const [path = '', query] = (request.url ?? '').split('?');
          const isPage =
            request.headers.accept?.includes('text/html') &&
            /^(\/[a-z0-9-]+)+$/.test(path);
          if (!isPage) return next();
          response.writeHead(302, {
            Location: `${path}/${query ? `?${query}` : ''}`,
          });
          response.end();
        };
        // Astro puts its own check first once the server is ready, so this goes in after it.
        setTimeout(() =>
          server.middlewares.stack.unshift({ route: '', handle: redirect }),
        );
      },
    },
  };
}
