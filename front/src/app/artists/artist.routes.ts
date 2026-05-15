import { Routes } from '@angular/router';
import { Artists } from './artist-add/artists';
import { ArtistList } from './artist-list/artist-list';

export const artistRoutes: Routes = [
  {
    path: 'artists',
    component: Artists,
  },
  {
    path: 'artist-list',
    component: ArtistList,
  },
];
