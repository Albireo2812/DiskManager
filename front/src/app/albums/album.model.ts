import { Artist } from '../artists/artist.model';

export interface Album {
  id: number;
  title: string;
  year: number;
  coverArt: string;
  artist: Artist;
  createdAt: string;
  updatedAt: string;
}
