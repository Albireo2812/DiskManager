import { Component, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { ArtistEditDialog } from '../artist-edit-dialog/artist-edit-dialog';
import { ArtistDeleteDialog } from '../artist-delete-dialog/artist-delete-dialog';
import { ArtistService } from '../artist.service';
import { Artist } from '../artist.model';

@Component({
  selector: 'app-artist-detail-dialog',
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './artist-detail-dialog.html',
})
export class ArtistDetailDialog {
  artist = signal<Artist>(inject<Artist>(MAT_DIALOG_DATA));
  private readonly dialogRef = inject(MatDialogRef<ArtistDetailDialog>);
  private readonly dialog = inject(MatDialog);
  private readonly artistService = inject(ArtistService);

  openEdit() {
    const editRef = this.dialog.open(ArtistEditDialog, {
      width: '600px',
      data: this.artist(),
    });

    editRef.afterClosed().subscribe((updatedArtist: Artist) => {
      if (updatedArtist) {
        this.artist.set(updatedArtist);
      }
    });
  }

  openDelete() {
    const deleteRef = this.dialog.open(ArtistDeleteDialog, {
      data: this.artist(),
    });

    deleteRef.afterClosed().subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.artistService.deleteArtist(this.artist().id).subscribe({
          next: () => this.dialogRef.close(true),
          error: (err) => console.error('Erreur lors de la suppression :', err),
        });
      }
    });
  }
}
