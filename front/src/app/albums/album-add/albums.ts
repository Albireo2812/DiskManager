import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AlbumNotEmptyDialog } from '../album-not-empty-dialog/album-not-empty-dialog';
import { AlbumService } from '../album.service';

@Component({
  selector: 'app-albums',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule],
  templateUrl: './albums.html',
  styleUrl: './albums.css',
})
export class Albums {
  private readonly albumService = inject(AlbumService);

  albumForm = new FormGroup({
    albumTitleControl: new FormControl('', Validators.required),
    albumYearControl: new FormControl('', Validators.required),
    albumCoverArtControl: new FormControl(''),
    albumArtistControl: new FormControl('', Validators.required),
  });

  private readonly dialog = inject(MatDialog);
  private readonly router = inject(Router);

  onSubmit() {
    // Validation de l'artiste et enregistrement en base
    if (this.albumForm.valid) {
      this.albumService
        .addAlbum({
          title: this.albumForm.value.albumTitleControl as string,
          year: this.albumForm.value.albumYearControl as number,
          coverArt: this.albumForm.value.albumCoverArtControl as string,
          artistId: this.albumForm.value.albumArtistControl as number,
        })
        .subscribe({
          next: () => this.router.navigate(['']),
          error: (err) => console.error('Erreur lors de la création :', err),
        });
    }
  }

  onCancel() {
    if (
      !(this.albumForm.value.albumTitleControl === '') ||
      !(this.albumForm.value.albumYearControl === '') ||
      !(this.albumForm.value.albumCoverArtControl === '')
    ) {
      const dialogRef = this.dialog.open(AlbumNotEmptyDialog);
      dialogRef.afterClosed().subscribe((result) => {
        console.log(`Dialog result: ${result}`);
      });
    } else {
      this.router.navigate(['']);
    }
  }
}
