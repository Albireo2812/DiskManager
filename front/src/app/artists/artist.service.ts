import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Artist, ArtistCreate } from './artist.model';

@Injectable({ providedIn: 'root' })
export class ArtistService {
  private apiUrl = 'http://localhost:3333/api/artists';
  private readonly http = inject(HttpClient);

  addArtist(artist: ArtistCreate) {
    return this.http.post(this.apiUrl, artist);
  }

  getArtists() {
    return this.http.get<Artist[]>(this.apiUrl);
  }

  updateArtist(id: number, artist: ArtistCreate) {
    return this.http.put<Artist>(`${this.apiUrl}/${id}`, artist);
  }

  deleteArtist(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
