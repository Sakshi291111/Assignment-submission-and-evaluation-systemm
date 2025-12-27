import { LayoutDashboard, FileText, Send, Award, ClipboardList } from 'lucide-react';
import Sidebar from '../Sidebar';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { User } from '../../App';
import { useState } from 'react';
import { toast } from 'sonner';
import { Toaster } from '../ui/sonner';

interface CreateAssignmentProps {
  user: User;
  onLogout: () => void;
}

export default function CreateAssignment({ user, onLogout }: CreateAssignmentProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [instructions, setInstructions] = useState('');

  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { path: '/admin/create-assignment', label: 'Create Assignment', icon: <FileText className="w-5 h-5" /> },
    { path: '/admin/assignments', label: 'View Assignments', icon: <ClipboardList className="w-5 h-5" /> },
    { path: '/admin/submissions', label: 'Submissions', icon: <Send className="w-5 h-5" /> },
    { path: '/admin/grades', label: 'Grades', icon: <Award className="w-5 h-5" /> },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Assignment created successfully!');
    setTitle('');
    setDescription('');
    setDueDate('');
    setInstructions('');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Toaster />
      <Sidebar userName={user.name} role="admin" menuItems={menuItems} onLogout={onLogout} />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl text-gray-900 mb-2">Create Assignment</h1>
            <p className="text-gray-600">Create a new assignment for students.</p>
          </div>

          <div className="bg-white rounded-lg shadow p-8 max-w-3xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-gray-900">Assignment Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Data Structures Final Project"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-gray-900">Description</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide a brief description of the assignment"
                  rows={4}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dueDate" className="text-gray-900">Due Date</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="instructions" className="text-gray-900">Upload Instructions</Label>
                <Textarea
                  id="instructions"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Provide detailed instructions for submitting the assignment"
                  rows={6}
                  required
                />
              </div>

              <div className="flex gap-4">
                <Button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                >
                  Create Assignment
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setTitle('');
                    setDescription('');
                    setDueDate('');
                    setInstructions('');
                  }}
                >
                  Clear Form
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
