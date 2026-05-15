import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtistDeleteDialog } from './artist-delete-dialog';

describe('ArtistDeleteDialog', () => {
  let component: ArtistDeleteDialog;
  let fixture: ComponentFixture<ArtistDeleteDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtistDeleteDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArtistDeleteDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
