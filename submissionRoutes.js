const express = require('express');
const router = express.Router();
const Submission = require('../models/Submission');
const {protect,admin} = require('../middleware/authMiddleware');
const multer = require('multer');

const storage = multer.diskStorage({
  destination:(req,file,cb)=>cb(null,'uploads/'),
  filename:(req,file,cb)=>cb(null,Date.now()+"-"+file.originalname)
});
const upload = multer({storage});

// POST /submit/:assignmentId → Student
router.post('/submit/:assignmentId', protect, upload.single('file'), async (req,res)=>{
  const submission = await Submission.create({
    assignment:req.params.assignmentId,
    student:req.user._id,
    fileUrl:req.file.path
  });
  res.status(201).json(submission);
});

// GET /my-submissions → Student
router.get('/my-submissions', protect, async (req,res)=>{
  res.json(await Submission.find({student:req.user._id}).populate('assignment'));
});

// GET /submissions/:assignmentId → Admin
router.get('/submissions/:assignmentId', protect, admin, async (req,res)=>{
  res.json(await Submission.find({assignment:req.params.assignmentId}).populate('student'));
});

// PATCH /grade/:submissionId → Admin
router.patch('/grade/:submissionId', protect, admin, async (req,res)=>{
  res.json(await Submission.findByIdAndUpdate(req.params.submissionId,req.body,{new:true}));
});

module.exports = router;
