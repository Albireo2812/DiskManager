export interface Artist {
  id: number;
  fullName: string;
  biography: string;
  nationality: string;
  createdAt: string;
  updatedAt: string;
}

export interface ArtistCreate {
  fullName: string;
  biography: string;
  nationality: string;
}
