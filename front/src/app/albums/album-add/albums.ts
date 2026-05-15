import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialog } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { AlbumNotEmptyDialog } from '../album-not-empty-dialog/album-not-empty-dialog';
import { AlbumService } from '../album.service';
import { ArtistService } from '../../artists/artist.service';
import { Artist } from '../../artists/artist.model';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatSelectFilterComponent } from '@devlukaszmichalak/mat-select-filter';

@Component({
  selector: 'app-albums',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatAutocompleteModule,
    MatSelectFilterComponent,
  ],
  templateUrl: './albums.html',
  styleUrl: './albums.css',
})
export class Albums implements OnInit {
  private readonly albumService = inject(AlbumService);
  private readonly artistService = inject(ArtistService);

  artists = signal<Artist[]>([]);
  filteredArtists = signal<Artist[]>([]);

  albumForm = new FormGroup({
    albumTitleControl: new FormControl('', { validators: Validators.required, nonNullable: true }),
    albumYearControl: new FormControl(0, { validators: Validators.required, nonNullable: true }),
    albumCoverArtControl: new FormControl(''),
    albumArtistControl: new FormControl(0, { validators: Validators.required, nonNullable: true }),
  });

  private readonly dialog = inject(MatDialog);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.artistService.getArtists().subscribe((artists) => {
      this.artists.set(artists);
      this.filteredArtists.set(artists);
    });
  }

  onSubmit() {
    // Validation de l'artiste et enregistrement en base
    if (this.albumForm.valid) {
      this.albumService
        .addAlbum({
          title: this.albumForm.controls.albumTitleControl.value,
          year: this.albumForm.controls.albumYearControl.value,
          coverArt: this.albumForm.controls.albumCoverArtControl.value,
          artistId: this.albumForm.controls.albumArtistControl.value,
        })
        .subscribe({
          next: () => this.router.navigate(['']),
          error: (err) => console.error('Erreur lors de la création :', err),
        });
    }
  }

  onCancel() {
    if (this.albumForm.dirty) {
      const dialogRef = this.dialog.open(AlbumNotEmptyDialog);
      dialogRef.afterClosed().subscribe((result) => {
        console.log(`Dialog result: ${result}`);
      });
    } else {
      this.router.navigate(['']);
    }
  }
}
