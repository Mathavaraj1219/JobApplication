import express from "express";
import {postApplication, getApplication} from '../operation/serverOperation.js';
import applicationModel from '../models/applicationModel.js';

const router = express.Router();

router.post('/',postApplication);
router.get('/',getApplication);

router.get('/:id', async(req,res) =>{
    const files = await applicationModel.findById(req.params.id);
  if (!files || !files.resume?.data) {
    return res.status(404).send("File not found");
  }
  res.contentType(files.resume.contentType);
  res.send(files.resume.data);

});


export default router;