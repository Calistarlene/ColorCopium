import express from 'express';
import { savePallete, getPalletes, updatePallete, deletePallete } from '../controllers/palleteController';
import { getColorsHoC, searchColors } from '../controllers/colorController';

const router = express.Router();

//Pallete Endpoints
router.post('/palletes', savePallete);
router.get('/palletes', getPalletes);
router.put('/palletes/:id', updatePallete);
router.delete('/palletes/:id', deletePallete);


//HoC Endpoints
router.post('/colors', savePallete);
router.get('/colors/:collectionType/:family', getColorsHoC);


export default router;