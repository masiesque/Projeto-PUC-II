import { asyncHandler } from '../middlewares/asyncHandler.js';
import { totemService } from '../services/totemService.js';

export const totemController = {
  retirar: asyncHandler(async (req, res) => {
    const { ra, livro_id } = req.body;
    const data = await totemService.retirarLivro({ ra, livro_id });
    res.status(201).json(data);
  }),

  devolver: asyncHandler(async (req, res) => {
    const { ra, livro_id, emprestimo_id } = req.body;
    const data = await totemService.devolverLivro({ ra, livro_id, emprestimo_id });
    res.json(data);
  })
};
