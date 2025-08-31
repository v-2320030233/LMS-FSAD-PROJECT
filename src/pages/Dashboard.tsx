import React, { useState, useRef, FormEvent, ChangeEvent } from 'react';
import Calendar from 'react-calendar';
import { format } from 'date-fns';
import { Clock, CheckCircle, Plus, X, Trash2, Upload, Paperclip } from 'lucide-react';
import { Assignment, Submission } from '../types';
import 'react-calendar/dist/Calendar.css';

const Dashboard: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: 1,
      title: 'React Fundamentals Quiz',
      course: 'Web Development',
      dueDate: '2024-03-25',
      status: 'pending',
      description: 'Complete the quiz on React hooks and component lifecycle.',
      submissions: []
    },
    {
      id: 2,
      title: 'Database Design Project',
      course: 'Database Management',
      dueDate: '2024-03-28',
      status: 'pending',
      description: 'Design and implement a database schema for an e-commerce platform.',
      submissions: []
    },
    {
      id: 3,
      title: 'UI/UX Case Study',
      course: 'User Interface Design',
      dueDate: '2024-03-30',
      status: 'completed',
      description: 'Analyze and present a case study on mobile app user experience.',
      submissions: [
        {
          id: 1,
          fileName: 'case-study.pdf',
          file: null,
          submittedAt: '2024-03-20',
          notes: 'Final submission with all requirements'
        }
      ]
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [isNewAssignment, setIsNewAssignment] = useState<boolean>(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<boolean>(false);
  const [showSubmissionModal, setShowSubmissionModal] = useState<boolean>(false);
  const [newSubmission, setNewSubmission] = useState<Submission>({
    id: 0,
    fileName: '',
    file: null,
    submittedAt: format(new Date(), 'yyyy-MM-dd'),
    notes: ''
  });

  const initialAssignmentState: Assignment = {
    id: Date.now(),
    title: '',
    course: '',
    dueDate: format(new Date(), 'yyyy-MM-dd'),
    status: 'pending',
    description: '',
    submissions: []
  };

  const [newAssignment, setNewAssignment] = useState<Assignment>(initialAssignmentState);

  const handleAssignmentClick = (assignment: Assignment): void => {
    setSelectedAssignment(assignment);
    setIsNewAssignment(false);
    setIsModalOpen(true);
  };

  const handleNewAssignment = (): void => {
    setNewAssignment({ ...initialAssignmentState, id: Date.now() });
    setSelectedAssignment(null);
    setIsNewAssignment(true);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (isNewAssignment) {
      setAssignments([...assignments, { ...newAssignment, id: Date.now() }]);
    } else if (selectedAssignment) {
      setAssignments(
        assignments.map((a) =>
          a.id === selectedAssignment.id ? selectedAssignment : a
        )
      );
    }
    setIsModalOpen(false);
  };

  const handleDelete = (): void => {
    if (selectedAssignment) {
      setAssignments(assignments.filter((a) => a.id !== selectedAssignment.id));
      setShowDeleteConfirm(false);
      setIsModalOpen(false);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];
    if (file) {
      setNewSubmission({
        ...newSubmission,
        fileName: file.name,
        file: file
      });
    }
  };

  const handleSubmissionSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (selectedAssignment && newSubmission.file) {
      const submission: Submission = {
        ...newSubmission,
        id: Date.now()
      };
      
      const updatedAssignment: Assignment = {
        ...selectedAssignment,
        submissions: [...selectedAssignment.submissions, submission]
      };

      setAssignments(
        assignments.map((a) =>
          a.id === selectedAssignment.id ? updatedAssignment : a
        )
      );
      setShowSubmissionModal(false);
      setNewSubmission({
        id: 0,
        fileName: '',
        file: null,
        submittedAt: format(new Date(), 'yyyy-MM-dd'),
        notes: ''
      });
    }
  };

  const handleDeleteSubmission = (submissionId: number): void => {
    if (selectedAssignment) {
      const updatedAssignment: Assignment = {
        ...selectedAssignment,
        submissions: selectedAssignment.submissions.filter(s => s.id !== submissionId)
      };
      
      setAssignments(
        assignments.map((a) =>
          a.id === selectedAssignment.id ? updatedAssignment : a
        )
      );
    }
  };

  const handleFileClick = (): void => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <button
          onClick={handleNewAssignment}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Assignment
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Upcoming Assignments</h2>
          <div className="space-y-4">
            {assignments.map((assignment) => (
              <div
                key={assignment.id}
                className="border-l-4 border-indigo-400 bg-indigo-50 p-4 rounded-r-lg cursor-pointer hover:bg-indigo-100 transition-colors duration-150"
                onClick={() => handleAssignmentClick(assignment)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">{assignment.title}</h3>
                    <p className="text-sm text-gray-500">{assignment.course}</p>
                    {assignment.submissions.length > 0 && (
                      <p className="text-xs text-indigo-600 mt-1">
                        <Paperclip className="h-3 w-3 inline mr-1" />
                        {assignment.submissions.length} submission(s)
                      </p>
                    )}
                  </div>
                  {assignment.status === 'completed' ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>Due {format(new Date(assignment.dueDate), 'MMM d, yyyy')}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Calendar</h2>
          <div className="calendar-container">
            <Calendar
              className="w-full rounded-lg border-0 shadow-sm"
              tileClassName="rounded-lg hover:bg-indigo-100"
            />
          </div>
        </div>
      </div>

      {/* Assignment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-lg w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                {isNewAssignment ? 'New Assignment' : 'Edit Assignment'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  value={isNewAssignment ? newAssignment.title : selectedAssignment?.title || ''}
                  onChange={(e) => {
                    if (isNewAssignment) {
                      setNewAssignment({ ...newAssignment, title: e.target.value });
                    } else if (selectedAssignment) {
                      setSelectedAssignment({ ...selectedAssignment, title: e.target.value });
                    }
                  }}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="course" className="block text-sm font-medium text-gray-700">
                  Course
                </label>
                <input
                  type="text"
                  id="course"
                  value={isNewAssignment ? newAssignment.course : selectedAssignment?.course || ''}
                  onChange={(e) => {
                    if (isNewAssignment) {
                      setNewAssignment({ ...newAssignment, course: e.target.value });
                    } else if (selectedAssignment) {
                      setSelectedAssignment({ ...selectedAssignment, course: e.target.value });
                    }
                  }}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700">
                  Due Date
                </label>
                <input
                  type="date"
                  id="dueDate"
                  value={isNewAssignment ? newAssignment.dueDate : selectedAssignment?.dueDate || ''}
                  onChange={(e) => {
                    if (isNewAssignment) {
                      setNewAssignment({ ...newAssignment, dueDate: e.target.value });
                    } else if (selectedAssignment) {
                      setSelectedAssignment({ ...selectedAssignment, dueDate: e.target.value });
                    }
                  }}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  id="description"
                  value={isNewAssignment ? newAssignment.description : selectedAssignment?.description || ''}
                  onChange={(e) => {
                    if (isNewAssignment) {
                      setNewAssignment({ ...newAssignment, description: e.target.value });
                    } else if (selectedAssignment) {
                      setSelectedAssignment({ ...selectedAssignment, description: e.target.value });
                    }
                  }}
                  rows={3}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                  Status
                </label>
                <select
                  id="status"
                  value={isNewAssignment ? newAssignment.status : selectedAssignment?.status || 'pending'}
                  onChange={(e) => {
                    const status = e.target.value as 'pending' | 'completed';
                    if (isNewAssignment) {
                      setNewAssignment({ ...newAssignment, status });
                    } else if (selectedAssignment) {
                      setSelectedAssignment({ ...selectedAssignment, status });
                    }
                  }}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              {!isNewAssignment && selectedAssignment && (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Submissions
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowSubmissionModal(true)}
                      className="inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md text-indigo-600 hover:text-indigo-500"
                    >
                      <Upload className="h-4 w-4 mr-1" />
                      Add Submission
                    </button>
                  </div>
                  <div className="bg-gray-50 rounded-md p-2 space-y-2">
                    {selectedAssignment.submissions.map((submission) => (
                      <div key={submission.id} className="flex justify-between items-center text-sm bg-white p-2 rounded">
                        <div>
                          <p className="font-medium">{submission.fileName}</p>
                          <p className="text-gray-500 text-xs">
                            Submitted on {format(new Date(submission.submittedAt), 'MMM d, yyyy')}
                          </p>
                          {submission.notes && (
                            <p className="text-gray-500 text-xs mt-1">{submission.notes}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteSubmission(submission.id)}
                          className="text-red-600 hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    {selectedAssignment.submissions.length === 0 && (
                      <p className="text-gray-500 text-sm text-center py-2">No submissions yet</p>
                    )}
                  </div>
                </div>
              )}

              <div className="flex justify-between space-x-3 mt-6">
                {!isNewAssignment && (
                  <button
                    type="button"
                    onClick={() => setShowDeleteConfirm(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </button>
                )}
                <div className="flex space-x-3 ml-auto">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    {isNewAssignment ? 'Create Assignment' : 'Save Changes'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Submission Modal */}
      {showSubmissionModal && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Add Submission</h2>
              <button
                onClick={() => setShowSubmissionModal(false)}
                className="text-gray-400 hover:text-gray-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmissionSubmit} className="space-y-4">
              <div>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div
                  onClick={handleFileClick}
                  className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md cursor-pointer hover:border-indigo-500"
                >
                  <div className="space-y-1 text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600">
                      <label className="relative cursor-pointer rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                        {newSubmission.file ? (
                          <span>{newSubmission.fileName}</span>
                        ) : (
                          <span>Upload a file</span>
                        )}
                      </label>
                    </div>
                    <p className="text-xs text-gray-500">
                      Click to select a file
                    </p>
                  </div>
                </div>
              </div>
              <div>
                <label htmlFor="submissionDate" className="block text-sm font-medium text-gray-700">
                  Submission Date
                </label>
                <input
                  type="date"
                  id="submissionDate"
                  value={newSubmission.submittedAt}
                  onChange={(e) => setNewSubmission({ ...newSubmission, submittedAt: e.target.value })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
                  Notes
                </label>
                <textarea
                  id="notes"
                  value={newSubmission.notes}
                  onChange={(e) => setNewSubmission({ ...newSubmission, notes: e.target.value })}
                  rows={3}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowSubmissionModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newSubmission.file}
                  className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add Submission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Delete Assignment</h2>
            <p className="text-gray-500 mb-6">
              Are you sure you want to delete this assignment? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;