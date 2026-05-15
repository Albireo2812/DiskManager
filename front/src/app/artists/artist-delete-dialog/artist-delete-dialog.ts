import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Artist } from '../artist.model';

@Component({
  selector: 'app-artist-delete-dialog',
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './artist-delete-dialog.html',
})
export class ArtistDeleteDialog {
  readonly artist = inject<Artist>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<ArtistDeleteDialog>);

  confirm() {
    this.dialogRef.close(true);
  }

  cancel() {
    this.dialogRef.close(false);
  }
}
