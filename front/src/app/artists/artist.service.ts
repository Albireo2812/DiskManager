import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Artist } from './artist.model';

@Injectable({ providedIn: 'root' })
export class ArtistService {
  private apiUrl = 'http://localhost:3333/api/artists';
  private readonly http = inject(HttpClient);

  addArtist(artist: { fullName: string; biography: string; nationality: string }) {
    return this.http.post(this.apiUrl, artist);
  }

  getArtists() {
    return this.http.get<Artist[]>(this.apiUrl);
  }

  updateArtist(id: number, artist: { fullName: string; biography: string; nationality: string }) {
    return this.http.put(`${this.apiUrl}/${id}`, artist);
  }

  deleteArtist(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
