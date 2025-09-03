import Jobs from "../models/Jobs.js";

// Get all jobs
export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Jobs.find();
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching jobs', error });
  }
};

// Get job by ID
export const getJobById = async (req, res) => {
  try {
    const job = await Jobs.findOne({ id: parseInt(req.params.id) });
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching job', error });
  }
};

// Create a new job
export const createJob = async (req, res) => {
  try {
    const job = new Jobs(req.body);
    await job.save();
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Error creating job', error });
  }
};



// Insert multiple jobs
export const insertManyJobs = async (req, res) => {
  try {
    const jobs = req.body; // Expecting an array of job objects
    if (!Array.isArray(jobs) || jobs.length === 0) {
      return res.status(400).json({ message: 'Invalid or empty job array' });
    }

    const insertedJobs = await Jobs.insertMany(jobs, { ordered: false }); 
    res.status(201).json({ message: 'Jobs inserted successfully!', insertedJobs });
  } catch (error) {
    res.status(500).json({ message: 'Error inserting jobs', error });
  }
};
