import React, { useState, FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { Plus, X, Edit2, Trash2, Save } from 'lucide-react';
import { Note } from '../types';

const Home: React.FC = () => {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([
    {
      id: 1,
      title: 'Web Development Notes',
      content: 'React hooks are functions that allow you to use state and other React features in functional components.',
      createdAt: '2024-03-20',
      lastModified: '2024-03-20'
    }
  ]);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const initialNoteState: Note = {
    id: Date.now(),
    title: '',
    content: '',
    createdAt: new Date().toISOString().split('T')[0],
    lastModified: new Date().toISOString().split('T')[0]
  };

  const [newNote, setNewNote] = useState<Note>(initialNoteState);

  const handleNewNote = (): void => {
    setNewNote({ ...initialNoteState, id: Date.now() });
    setSelectedNote(null);
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const handleEditNote = (note: Note): void => {
    setSelectedNote(note);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDeleteNote = (noteId: number): void => {
    setNotes(notes.filter(note => note.id !== noteId));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!isEditing) {
      setNotes([...notes, { ...newNote, id: Date.now() }]);
    } else if (selectedNote) {
      setNotes(
        notes.map((note) =>
          note.id === selectedNote.id
            ? { ...selectedNote, lastModified: new Date().toISOString().split('T')[0] }
            : note
        )
      );
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome back, {user?.name}!</h1>
            <p className="text-gray-600">
              Access your courses, assignments, and learning materials all in one place.
            </p>
          </div>
          <button
            onClick={handleNewNote}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Note
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note) => (
            <div
              key={note.id}
              className="bg-white border rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-medium text-gray-900">{note.title}</h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditNote(note)}
                      className="text-gray-400 hover:text-indigo-600"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteNote(note.id)}
                      className="text-gray-400 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{note.content}</p>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Created: {note.createdAt}</span>
                  <span>Modified: {note.lastModified}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Note Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-lg w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                {isEditing ? 'Edit Note' : 'New Note'}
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
                  value={isEditing ? selectedNote?.title || '' : newNote.title}
                  onChange={(e) => {
                    if (isEditing && selectedNote) {
                      setSelectedNote({ ...selectedNote, title: e.target.value });
                    } else {
                      setNewNote({ ...newNote, title: e.target.value });
                    }
                  }}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="content" className="block text-sm font-medium text-gray-700">
                  Content
                </label>
                <textarea
                  id="content"
                  value={isEditing ? selectedNote?.content || '' : newNote.content}
                  onChange={(e) => {
                    if (isEditing && selectedNote) {
                      setSelectedNote({ ...selectedNote, content: e.target.value });
                    } else {
                      setNewNote({ ...newNote, content: e.target.value });
                    }
                  }}
                  rows={6}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  required
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isEditing ? 'Save Changes' : 'Create Note'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;