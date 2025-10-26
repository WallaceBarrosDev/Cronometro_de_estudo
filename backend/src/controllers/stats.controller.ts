import { Request, Response } from 'express';
import * as statsService from '../services/stats.service';

export const getStats = async (req: Request, res: Response) => {
  try {
    const { userId } = req.query;
    const stats = await statsService.getStats(Number(userId));
    res.status(200).json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Error getting stats' });
  }
};
