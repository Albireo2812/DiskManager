import { Routes } from '@angular/router';
import { MainLayout } from './main-layout/main-layout';
import { artistRoutes } from './artists/artist.routes';
import { albumRoutes } from './albums/album.routes';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [...artistRoutes, ...albumRoutes],
  },
];
