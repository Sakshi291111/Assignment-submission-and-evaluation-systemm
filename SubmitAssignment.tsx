import { LayoutDashboard, FileText, Award, Upload } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../Sidebar';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { User } from '../../App';
import { useState } from 'react';
import { toast } from 'sonner';
import { Toaster } from '../ui/sonner';

interface SubmitAssignmentProps {
  user: User;
  onLogout: () => void;
}

export default function SubmitAssignment({ user, onLogout }: SubmitAssignmentProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const menuItems = [
    { path: '/student', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { path: '/student/assignments', label: 'Assignments', icon: <FileText className="w-5 h-5" /> },
    { path: '/student/grades', label: 'Grades', icon: <Award className="w-5 h-5" /> },
  ];

  const assignment = {
    title: 'Data Structures Final Project',
    description: 'Implement a complete binary search tree with visualization. Include unit tests and documentation.',
    dueDate: '2025-01-15',
    instructions: 'Please submit your assignment as a ZIP file containing all source code, documentation, and test files. Make sure your code is well-commented and follows proper coding standards.'
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      toast.error('Please select a file to upload');
      return;
    }
    toast.success('Assignment submitted successfully!');
    setTimeout(() => {
      navigate('/student/assignments');
    }, 1500);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Toaster />
      <Sidebar userName={user.name} role="student" menuItems={menuItems} onLogout={onLogout} />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl text-gray-900 mb-2">Submit Assignment</h1>
            <p className="text-gray-600">Upload your assignment files.</p>
          </div>

          <div className="max-w-3xl">
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <h3 className="text-xl text-gray-900 mb-4">{assignment.title}</h3>
              <p className="text-gray-600 mb-4">{assignment.description}</p>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                <span>Due Date:</span>
                <span className="text-blue-600">{assignment.dueDate}</span>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-900 mb-2">Submission Instructions:</p>
                <p className="text-gray-700 text-sm">{assignment.instructions}</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="file" className="text-gray-900">Upload File</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-400 transition-colors">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <label htmlFor="file" className="cursor-pointer">
                      <span className="text-blue-600 hover:text-blue-700">Click to upload</span>
                      <span className="text-gray-600"> or drag and drop</span>
                      <input
                        id="file"
                        type="file"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                    <p className="text-sm text-gray-500 mt-2">PDF, ZIP, DOC up to 10MB</p>
                    {selectedFile && (
                      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm text-blue-900">Selected: {selectedFile.name}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    Submit Assignment
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate('/student/assignments')}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
