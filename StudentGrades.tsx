import { LayoutDashboard, FileText, Award } from 'lucide-react';
import Sidebar from '../Sidebar';
import { User } from '../../App';

interface StudentGradesProps {
  user: User;
  onLogout: () => void;
}

export default function StudentGrades({ user, onLogout }: StudentGradesProps) {
  const menuItems = [
    { path: '/student', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { path: '/student/assignments', label: 'Assignments', icon: <FileText className="w-5 h-5" /> },
    { path: '/student/grades', label: 'Grades', icon: <Award className="w-5 h-5" /> },
  ];

  const grades = [
    {
      assignmentName: 'Algorithm Analysis Essay',
      grade: 95,
      feedback: 'Excellent work! Your analysis of sorting algorithms was thorough and well-researched. Great use of Big-O notation and clear explanations.',
      gradedDate: '2025-01-11'
    },
    {
      assignmentName: 'Database Design Assignment',
      grade: 88,
      feedback: 'Good effort on the database schema. The normalization was correct, but you could improve the ER diagram clarity. Consider adding more detailed relationships.',
      gradedDate: '2025-01-06'
    },
    {
      assignmentName: 'Software Engineering Quiz',
      grade: 92,
      feedback: 'Well done! Strong understanding of software development principles. Keep up the good work.',
      gradedDate: '2024-12-20'
    },
    {
      assignmentName: 'Data Structures Final Project',
      grade: null,
      feedback: null,
      gradedDate: null
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar userName={user.name} role="student" menuItems={menuItems} onLogout={onLogout} />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl text-gray-900 mb-2">My Grades</h1>
            <p className="text-gray-600">View your grades and feedback from instructors.</p>
          </div>

          <div className="grid gap-6">
            {grades.map((item, index) => (
              <div key={index} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl text-gray-900 mb-2">{item.assignmentName}</h3>
                    {item.gradedDate && (
                      <p className="text-sm text-gray-600">Graded on: {item.gradedDate}</p>
                    )}
                  </div>
                  <div className="text-right">
                    {item.grade !== null ? (
                      <>
                        <p className="text-4xl text-green-600">{item.grade}</p>
                        <p className="text-sm text-gray-600">/ 100</p>
                      </>
                    ) : (
                      <span className="px-4 py-2 rounded-full text-sm bg-orange-100 text-orange-700">
                        Pending
                      </span>
                    )}
                  </div>
                </div>

                {item.feedback && (
                  <div className="bg-gray-50 p-4 rounded-lg mt-4">
                    <p className="text-gray-900 mb-2">Instructor Feedback:</p>
                    <p className="text-gray-700">{item.feedback}</p>
                  </div>
                )}

                {!item.feedback && (
                  <div className="bg-gray-50 p-4 rounded-lg mt-4">
                    <p className="text-gray-600 italic">Grading in progress...</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
