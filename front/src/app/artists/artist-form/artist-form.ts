import { Component, inject, input, output, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Artist } from '../artist.model';

@Component({
  selector: 'app-artist-form',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule],
  templateUrl: './artist-form.html',
  styleUrl: './artist-form.css',
})
export class ArtistFormComponent implements OnInit {
  readonly artist = input<Artist | null>(null);
  readonly submitted = output<{ fullName: string; biography: string; nationality: string }>();
  readonly cancelled = output<void>();

  artistForm = new FormGroup({
    artistNameControl: new FormControl('', Validators.required),
    artistBiographyControl: new FormControl(''),
    artistNationalityControl: new FormControl(''),
  });

  ngOnInit() {
    const a = this.artist();
    console.log('artist reçu dans le form :', a);
    if (a) {
      this.artistForm.patchValue({
        artistNameControl: a.fullName,
        artistBiographyControl: a.biography,
        artistNationalityControl: a.nationality,
      });
    }
  }

  onSubmit() {
    if (this.artistForm.valid) {
      this.submitted.emit({
        fullName: this.artistForm.value.artistNameControl as string,
        biography: this.artistForm.value.artistBiographyControl as string,
        nationality: this.artistForm.value.artistNationalityControl as string,
      });
    }
  }

  onCancel() {
    this.cancelled.emit();
  }
}
