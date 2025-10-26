import { Router } from 'express';
import * as timerController from '../controllers/timer.controller';

const router = Router();

router.post('/start', timerController.start);
router.post('/pause', timerController.pause);
router.post('/resume', timerController.resume);
router.post('/stop', timerController.stop);
router.post('/cancel', timerController.cancel);

export default router;
