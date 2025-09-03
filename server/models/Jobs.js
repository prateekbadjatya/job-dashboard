import mongoose, { Schema } from 'mongoose';



const JobSchema = new Schema({
  id: { type: Number, required: true },
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  expiryDate: String,
  jobType: String,
  experienceRequired: String,
  salaryRange: String,
  skills: [String],
  postedDate: String,
  description: String,
  responsibilities: [String],
  benefits: [String],
  applyLink: String,
  remoteOption: String,
  industry: String
});

export default mongoose.model('Job', JobSchema);



