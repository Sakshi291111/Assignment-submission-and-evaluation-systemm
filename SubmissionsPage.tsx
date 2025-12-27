import { LayoutDashboard, FileText, Send, Award, ClipboardList, Download, Eye } from 'lucide-react';
import Sidebar from '../Sidebar';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { User } from '../../App';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { toast } from 'sonner';
import { Toaster } from '../ui/sonner';

interface SubmissionsPageProps {
  user: User;
  onLogout: () => void;
}

export default function SubmissionsPage({ user, onLogout }: SubmissionsPageProps) {
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);
  const [grade, setGrade] = useState('');
  const [feedback, setFeedback] = useState('');

  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { path: '/admin/create-assignment', label: 'Create Assignment', icon: <FileText className="w-5 h-5" /> },
    { path: '/admin/assignments', label: 'View Assignments', icon: <ClipboardList className="w-5 h-5" /> },
    { path: '/admin/submissions', label: 'Submissions', icon: <Send className="w-5 h-5" /> },
    { path: '/admin/grades', label: 'Grades', icon: <Award className="w-5 h-5" /> },
  ];

  const submissions = [
    {
      id: 1,
      studentName: 'John Doe',
      assignmentName: 'Data Structures Final Project',
      submissionDate: '2025-01-14',
      fileName: 'project_johndoe.zip',
      gradeStatus: 'Pending'
    },
    {
      id: 2,
      studentName: 'Alice Johnson',
      assignmentName: 'Algorithm Analysis Essay',
      submissionDate: '2025-01-09',
      fileName: 'essay_alice.pdf',
      gradeStatus: 'Graded'
    },
    {
      id: 3,
      studentName: 'Bob Smith',
      assignmentName: 'Database Design Assignment',
      submissionDate: '2025-01-04',
      fileName: 'database_bob.pdf',
      gradeStatus: 'Graded'
    },
    {
      id: 4,
      studentName: 'Carol White',
      assignmentName: 'Web Development Project',
      submissionDate: '2025-01-19',
      fileName: 'webapp_carol.zip',
      gradeStatus: 'Pending'
    },
  ];

  const handleGradeSubmit = () => {
    toast.success('Grade submitted successfully!');
    setGrade('');
    setFeedback('');
    setSelectedSubmission(null);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Toaster />
      <Sidebar userName={user.name} role="admin" menuItems={menuItems} onLogout={onLogout} />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl text-gray-900 mb-2">Submission Management</h1>
            <p className="text-gray-600">Review and grade student submissions.</p>
          </div>

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-900">Student Name</th>
                    <th className="px-6 py-3 text-left text-gray-900">Assignment Name</th>
                    <th className="px-6 py-3 text-left text-gray-900">Submission Date</th>
                    <th className="px-6 py-3 text-left text-gray-900">File</th>
                    <th className="px-6 py-3 text-left text-gray-900">Grade Status</th>
                    <th className="px-6 py-3 text-left text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {submissions.map((submission) => (
                    <tr key={submission.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{submission.studentName}</td>
                      <td className="px-6 py-4 text-gray-700">{submission.assignmentName}</td>
                      <td className="px-6 py-4 text-gray-600">{submission.submissionDate}</td>
                      <td className="px-6 py-4 text-gray-600">{submission.fileName}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          submission.gradeStatus === 'Pending'
                            ? 'bg-orange-100 text-orange-700'
                            : 'bg-green-100 text-green-700'
                        }`}>
                          {submission.gradeStatus}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm" onClick={() => setSelectedSubmission(submission)}>
                                <Eye className="w-4 h-4 mr-1" />
                                Grade
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Grade Submission</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4 mt-4">
                                <div>
                                  <p className="text-sm text-gray-600">Student: <span className="text-gray-900">{submission.studentName}</span></p>
                                  <p className="text-sm text-gray-600">Assignment: <span className="text-gray-900">{submission.assignmentName}</span></p>
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="grade">Grade (0-100)</Label>
                                  <Input
                                    id="grade"
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={grade}
                                    onChange={(e) => setGrade(e.target.value)}
                                    placeholder="Enter grade"
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor="feedback">Feedback</Label>
                                  <Textarea
                                    id="feedback"
                                    value={feedback}
                                    onChange={(e) => setFeedback(e.target.value)}
                                    placeholder="Provide feedback to the student"
                                    rows={6}
                                  />
                                </div>
                                <Button onClick={handleGradeSubmit} className="w-full bg-purple-600 hover:bg-purple-700">
                                  Submit Grade
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
