export interface VenueDTO {
  id: string;
  name: string;
  capacity: number;
  available: boolean;
  location: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IVenueRepository {
  createVenue(data: Omit<VenueDTO, 'id'>): Promise<VenueDTO>;
  findAll(): Promise<VenueDTO[]>;
  findById(id: string): Promise<VenueDTO | null>;
  updateAvailability(id: string, available: boolean): Promise<VenueDTO>;
}
