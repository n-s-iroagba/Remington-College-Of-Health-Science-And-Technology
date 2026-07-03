import { IVenueRepository, VenueDTO } from '../../domain/types/VenueTypes';
import { Venue } from '../../models/Venue';

export class VenueRepository implements IVenueRepository {
  async createVenue(data: Omit<VenueDTO, 'id'>): Promise<VenueDTO> {
    const venue = await Venue.create(data as any);
    return this.mapToDTO(venue);
  }

  async findAll(): Promise<VenueDTO[]> {
    const venues = await Venue.findAll();
    return venues.map(this.mapToDTO);
  }

  async findById(id: string): Promise<VenueDTO | null> {
    const venue = await Venue.findByPk(id);
    return venue ? this.mapToDTO(venue) : null;
  }

  async updateAvailability(id: string, available: boolean): Promise<VenueDTO> {
    const venue = await Venue.findByPk(id);
    if (!venue) throw new Error('Venue not found');
    venue.available = available;
    await venue.save();
    return this.mapToDTO(venue);
  }

  private mapToDTO(venue: Venue): VenueDTO {
    return {
      id: venue.id,
      name: venue.name,
      capacity: venue.capacity,
      available: venue.available,
      location: venue.location,
      createdAt: venue.createdAt,
      updatedAt: venue.updatedAt
    };
  }
}
