const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');
const {protect,admin} = require('../middleware/authMiddleware');

// POST /assignments → Admin
router.post('/', protect, admin, async (req,res)=>{
  const assignment = await Assignment.create(req.body);
  res.status(201).json(assignment);
});

// GET /assignments → Admin, Student
router.get('/', protect, async (req,res)=>{
  res.json(await Assignment.find());
});

// GET /assignments/:id
router.get('/:id', protect, async (req,res)=>{
  res.json(await Assignment.findById(req.params.id));
});

// PUT /assignments/:id → Admin
router.put('/:id', protect, admin, async (req,res)=>{
  res.json(await Assignment.findByIdAndUpdate(req.params.id,req.body,{new:true}));
});

// DELETE /assignments/:id → Admin
router.delete('/:id', protect, admin, async (req,res)=>{
  await Assignment.findByIdAndDelete(req.params.id);
  res.json({message:'Deleted'});
});

module.exports = router;
