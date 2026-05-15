import { Routes } from '@angular/router';
import { MainLayout } from './main-layout/main-layout';
import { Artists } from './artists/artist-add/artists';
import { ArtistList } from './artists/artist-list/artist-list';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: 'artists',
        component: Artists,
      },
      {
        path: 'artist-list',
        component: ArtistList,
      },
    ],
  },
];
