import applicationModel from '../models/applicationModel.js';
import multer from "multer";

const storage = multer.memoryStorage();
const upload = multer({storage});



    export const postApplication = [
  upload.single("MyFile"), 
  async (req, res) => {
    try {
      const {
        name,
        email,
        mobile_number,
        gender,
        district,
        state,
        nationality,
        year_of_passing,
        current_employer,
        current_designation,
        current_ctc,
        expected_ctc,
        notice_period,
        skill_set,
        resume,
      } = req.body;

      const fileData = req.file
        ? {
            filename: req.file.originalname,
            data: req.file.buffer, 
            contentType: req.file.mimetype,
          }
        : null;

      const newApplication = new applicationModel({
        name,
        email,
        mobile_number,
        gender,
        district,
        state,
        nationality,
        year_of_passing,
        current_employer,
        current_designation,
        current_ctc,
        expected_ctc,
        notice_period,
        skill_set: Array.isArray(skill_set) ? skill_set : [skill_set],
        resume: fileData
      });

      await newApplication.save();
      res.status(201).json({ message: "Application submitted successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error saving application" });
    }
  },
];

export const getApplication = async (req,res) =>{
    const data = await applicationModel.find();
    res.json(data);
}
