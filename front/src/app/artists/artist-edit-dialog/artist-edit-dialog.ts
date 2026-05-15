import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ArtistFormComponent } from '../artist-form/artist-form';
import { ArtistService } from '../artist.service';
import { Artist } from '../artist.model';

@Component({
  selector: 'app-artist-edit-dialog',
  imports: [MatDialogModule, MatButtonModule, ArtistFormComponent],
  templateUrl: './artist-edit-dialog.html',
  styleUrl: './artist-edit-dialog.css',
})
export class ArtistEditDialog {
  readonly artist = inject<Artist>(MAT_DIALOG_DATA);
  private readonly artistService = inject(ArtistService);
  private readonly dialogRef = inject(MatDialogRef<ArtistEditDialog>);

  onSubmitted(data: { fullName: string; biography: string; nationality: string }) {
    this.artistService.updateArtist(this.artist.id, data).subscribe({
      next: (response) => this.dialogRef.close(response.artist),
      error: (err) => console.error('Erreur lors de la modification :', err),
    });
  }

  onCancelled() {
    this.dialogRef.close(false);
  }
}
