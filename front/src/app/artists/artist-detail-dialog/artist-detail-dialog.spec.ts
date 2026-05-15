import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtistDetailDialog } from './artist-detail-dialog';

describe('ArtistDetailDialog', () => {
  let component: ArtistDetailDialog;
  let fixture: ComponentFixture<ArtistDetailDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtistDetailDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArtistDetailDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
