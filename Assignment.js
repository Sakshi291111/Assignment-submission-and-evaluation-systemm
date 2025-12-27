const mongoose = require('mongoose');

const assignmentSchema = mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  deadline: { type: Date, required: true }
},{timestamps:true});

module.exports = mongoose.model('Assignment', assignmentSchema);
