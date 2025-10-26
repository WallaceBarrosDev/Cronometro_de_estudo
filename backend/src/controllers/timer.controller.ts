import { Request, Response } from 'express';
import * as timerService from '../services/timer.service';

export const start = async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;
    const sessionId = await timerService.start(userId);
    res.status(201).json({ sessionId });
  } catch (error) {
    res.status(500).json({ message: 'Error starting the timer' });
  }
};

export const pause = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.body;
    await timerService.pause(sessionId);
    res.status(200).json({ message: 'Timer paused' });
  } catch (error) {
    res.status(500).json({ message: 'Error pausing the timer' });
  }
};

export const resume = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.body;
    await timerService.resume(sessionId);
    res.status(200).json({ message: 'Timer resumed' });
  } catch (error) {
    res.status(500).json({ message: 'Error resuming the timer' });
  }
};

export const stop = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.body;
    await timerService.stop(sessionId);
    res.status(200).json({ message: 'Timer stopped' });
  } catch (error) {
    res.status(500).json({ message: 'Error stopping the timer' });
  }
};

export const cancel = async (req: Request, res: Response) => {
    try {
      const { sessionId } = req.body;
      await timerService.cancel(sessionId);
      res.status(200).json({ message: 'Timer canceled' });
    } catch (error) {
      res.status(500).json({ message: 'Error canceling the timer' });
    }
  };
