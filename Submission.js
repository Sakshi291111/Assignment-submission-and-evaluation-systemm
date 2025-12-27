const mongoose = require('mongoose');

const submissionSchema = mongoose.Schema({
  assignment: { type: mongoose.Schema.Types.ObjectId, ref:'Assignment' },
  student: { type: mongoose.Schema.Types.ObjectId, ref:'User' },
  fileUrl: String,
  submittedAt: { type: Date, default: Date.now },
  grade: String,
  feedback: String
},{timestamps:true});

module.exports = mongoose.model('Submission', submissionSchema);
