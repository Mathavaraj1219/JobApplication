import mongoose from "mongoose";


const applicationSchema = new mongoose.Schema({
    name:String,
    email:String,
    mobile_number:String,
    gender:String,
    district:String,
    state:String,
    nationality:String,
    year_of_passing:String,
    current_employer:String,
    current_designation:String,
    current_ctc:String,
    expected_ctc:String,
    notice_period:String,
    skill_set:[String],
    resume: {
    filename: String,
    data: Buffer,
    contentType: String
  }
});

export default mongoose.model("applicationModel",applicationSchema);