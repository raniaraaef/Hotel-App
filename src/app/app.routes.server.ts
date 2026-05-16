import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // render everything on the client — avoids SSR issues with localStorage and json-server
  {
    path: '**',
    renderMode: RenderMode.Client,
  },
];
