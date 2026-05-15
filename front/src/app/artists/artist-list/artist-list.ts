import { Component, inject, OnInit, ChangeDetectionStrategy, signal } from '@angular/core';
import { ArtistService } from '../artist.service';
import { MatTableModule } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ArtistDetailDialog } from '../artist-detail-dialog/artist-detail-dialog';
import { Artist } from '../artist.model';

@Component({
  selector: 'app-artist-list',
  imports: [MatTableModule],
  templateUrl: './artist-list.html',
  styleUrl: './artist-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ArtistList implements OnInit {
  private readonly artistService = inject(ArtistService);
  private readonly dialog = inject(MatDialog);

  artists = signal<Artist[]>([]);
  displayedColumns = ['fullName', 'nationality'];

  ngOnInit() {
    this.artistService.getArtists().subscribe({
      next: (data) => this.artists.set(data),
      error: (err) => console.error('Erreur chargement artistes :', err),
    });
  }

  openDetail(artist: Artist) {
    const dialogRef = this.dialog.open(ArtistDetailDialog, {
      width: '400px',
      data: artist,
    });

    dialogRef.afterClosed().subscribe(() => {
      this.artistService.getArtists().subscribe({
        next: (data) => this.artists.set(data),
        error: (err) => console.error('Erreur rechargement artistes :', err),
      });
    });
  }
}
