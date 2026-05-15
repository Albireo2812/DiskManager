import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ArtistNotEmptyDialog } from '../artist-not-empty-dialog/artist-not-empty-dialog';
import { ArtistService } from '../artist.service';

@Component({
  selector: 'app-artists',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule],
  templateUrl: './artists.html',
  styleUrl: './artists.css',
})
export class Artists {
  private readonly artistService = inject(ArtistService);

  artistForm = new FormGroup({
    artistNameControl: new FormControl('', Validators.required),
    artistBiographyControl: new FormControl(''),
    artistNationalityControl: new FormControl(''),
  });

  private readonly dialog = inject(MatDialog);
  private readonly router = inject(Router);

  onSubmit() {
    // Validation de l'artiste et enregistrement en base
    if (this.artistForm.valid) {
      this.artistService
        .addArtist({
          fullName: this.artistForm.value.artistNameControl as string,
          biography: this.artistForm.value.artistBiographyControl as string,
          nationality: this.artistForm.value.artistNationalityControl as string,
        })
        .subscribe({
          next: () => this.router.navigate(['']),
          error: (err) => console.error('Erreur lors de la création :', err),
        });
    }
  }

  onCancel() {
    if (
      !(this.artistForm.value.artistNameControl === '') ||
      !(this.artistForm.value.artistBiographyControl === '') ||
      !(this.artistForm.value.artistNationalityControl === '')
    ) {
      const dialogRef = this.dialog.open(ArtistNotEmptyDialog);
      dialogRef.afterClosed().subscribe((result) => {
        console.log(`Dialog result: ${result}`);
      });
    } else {
      this.router.navigate(['']);
    }
  }
}
