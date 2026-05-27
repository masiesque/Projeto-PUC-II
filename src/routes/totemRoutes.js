import { Router } from 'express';
import { totemController } from '../controllers/totemController.js';

const router = Router();

router.post('/retirada', totemController.retirar);
router.post('/devolucao', totemController.devolver);

export default router;
