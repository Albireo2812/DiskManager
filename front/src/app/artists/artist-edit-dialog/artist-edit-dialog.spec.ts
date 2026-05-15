import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtistEditDialog } from './artist-edit-dialog';

describe('ArtistEditDialog', () => {
  let component: ArtistEditDialog;
  let fixture: ComponentFixture<ArtistEditDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtistEditDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArtistEditDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
