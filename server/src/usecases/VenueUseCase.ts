import { IVenueRepository, VenueDTO } from '../domain/types/VenueTypes';

export class VenueUseCase {
  constructor(private venueRepository: IVenueRepository) {}

  async createVenue(data: Omit<VenueDTO, 'id'>): Promise<VenueDTO> {
    return this.venueRepository.createVenue(data);
  }

  async getAllVenues(): Promise<VenueDTO[]> {
    return this.venueRepository.findAll();
  }

  async getVenueById(id: string): Promise<VenueDTO | null> {
    return this.venueRepository.findById(id);
  }

  async updateVenueAvailability(id: string, available: boolean): Promise<VenueDTO> {
    return this.venueRepository.updateAvailability(id, available);
  }
}
