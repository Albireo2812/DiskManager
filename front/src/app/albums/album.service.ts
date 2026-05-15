import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Album } from './album.model';

@Injectable({ providedIn: 'root' })
export class AlbumService {
  private apiUrl = 'http://localhost:3333/api/albums';
  private readonly http = inject(HttpClient);

  addAlbum(album: { title: string; year: number; coverArt: string | null; artistId: number }) {
    return this.http.post(this.apiUrl, album);
  }

  getAlbums() {
    return this.http.get<Album[]>(this.apiUrl);
  }

  updateAlbum(
    id: number,
    album: { title: string; year: number; coverArt: string | null; artistId: number },
  ) {
    return this.http.put(`${this.apiUrl}/${id}`, album);
  }

  deleteAlbum(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
