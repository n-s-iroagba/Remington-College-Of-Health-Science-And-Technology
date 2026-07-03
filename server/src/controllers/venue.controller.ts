import { Request, Response } from 'express';
import { VenueUseCase } from '../usecases/VenueUseCase';

export class VenueController {
  constructor(private venueUseCase: VenueUseCase) {}

  getAllVenues = async (req: Request, res: Response) => {
    try {
      const venues = await this.venueUseCase.getAllVenues();
      res.status(200).json({ success: true, data: venues });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  createVenue = async (req: Request, res: Response) => {
    try {
      const venue = await this.venueUseCase.createVenue(req.body);
      res.status(201).json({ success: true, data: venue });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  };

  updateVenueAvailability = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { available } = req.body;
      const venue = await this.venueUseCase.updateVenueAvailability(id, available);
      res.status(200).json({ success: true, data: venue });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  };
}
