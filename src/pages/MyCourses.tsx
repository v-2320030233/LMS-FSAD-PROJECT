import React, { useState } from 'react';
import { BookOpen, Clock, Users, FileText, Download, ArrowLeft } from 'lucide-react';
import { Course, CourseMaterial } from '../types';

const MyCourses: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const courses: Course[] = [
    {
      id: 1,
      title: 'Web Development',
      instructor: 'Dr. Sarah Johnson',
      progress: 75,
      students: 120,
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400',
      materials: [
        {
          id: 1,
          type: 'presentation',
          title: 'Introduction to React',
          description: 'Learn the basics of React and component-based architecture',
          fileUrl: 'https://example.com/react-intro.pdf'
        },
        {
          id: 2,
          type: 'assignment',
          title: 'React Components Project',
          description: 'Create a simple application using React components',
          dueDate: '2024-04-15'
        },
        {
          id: 3,
          type: 'presentation',
          title: 'Advanced React Patterns',
          description: 'Higher-order components, render props, and hooks',
          fileUrl: 'https://example.com/advanced-react.pdf'
        },
        {
          id: 4,
          type: 'assignment',
          title: 'Final Project',
          description: 'Build a complete web application using React',
          dueDate: '2024-05-01'
        }
      ]
    },
    {
      id: 2,
      title: 'Database Management',
      instructor: 'Prof. Michael Chen',
      progress: 45,
      students: 85,
      image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=400',
      materials: [
        {
          id: 5,
          type: 'presentation',
          title: 'SQL Fundamentals',
          description: 'Introduction to SQL queries and database design',
          fileUrl: 'https://example.com/sql-basics.pdf'
        },
        {
          id: 6,
          type: 'assignment',
          title: 'Database Design Project',
          description: 'Design and implement a database schema',
          dueDate: '2024-04-20'
        },
        {
          id: 7,
          type: 'presentation',
          title: 'Advanced SQL Queries',
          description: 'Complex joins, subqueries, and optimization',
          fileUrl: 'https://example.com/advanced-sql.pdf'
        },
        {
          id: 8,
          type: 'presentation',
          title: 'Database Normalization',
          description: 'Understanding normal forms and database design principles',
          fileUrl: 'https://example.com/normalization.pdf'
        }
      ]
    },
    {
      id: 3,
      title: 'User Interface Design',
      instructor: 'Lisa Anderson',
      progress: 90,
      students: 150,
      image: 'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=400',
      materials: [
        {
          id: 9,
          type: 'presentation',
          title: 'UI Design Principles',
          description: 'Learn core principles of effective UI design',
          fileUrl: 'https://example.com/ui-design.pdf'
        },
        {
          id: 10,
          type: 'assignment',
          title: 'UI/UX Case Study',
          description: 'Analyze and redesign a mobile application interface',
          dueDate: '2024-04-25'
        },
        {
          id: 11,
          type: 'presentation',
          title: 'Color Theory and Typography',
          description: 'Understanding visual hierarchy and design systems',
          fileUrl: 'https://example.com/color-typography.pdf'
        },
        {
          id: 12,
          type: 'presentation',
          title: 'Responsive Design',
          description: 'Creating interfaces that work across all devices',
          fileUrl: 'https://example.com/responsive-design.pdf'
        }
      ]
    }
  ];

  if (selectedCourse) {
    const presentations = selectedCourse.materials.filter(m => m.type === 'presentation');
    const assignments = selectedCourse.materials.filter(m => m.type === 'assignment');

    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSelectedCourse(null)}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-200"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Courses
          </button>
          <h1 className="text-2xl font-bold text-gray-900">{selectedCourse.title}</h1>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <img
            src={selectedCourse.image}
            alt={selectedCourse.title}
            className="w-full h-64 object-cover"
          />
          <div className="p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{selectedCourse.title}</h2>
                <p className="text-gray-600">{selectedCourse.instructor}</p>
              </div>
              <div className="flex items-center text-gray-600">
                <Users className="h-5 w-5 mr-2" />
                {selectedCourse.students} students enrolled
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Course Progress</h3>
              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between">
                  <div className="text-xs font-semibold inline-block text-indigo-600">
                    Progress
                  </div>
                  <div className="text-xs font-semibold inline-block text-indigo-600">
                    {selectedCourse.progress}%
                  </div>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-indigo-200">
                  <div
                    style={{ width: `${selectedCourse.progress}%` }}
                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-500"
                  ></div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Presentations Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 flex items-center">
                  <FileText className="h-5 w-5 mr-2 text-indigo-600" />
                  Presentations ({presentations.length})
                </h3>
                <div className="space-y-3">
                  {presentations.map((material) => (
                    <div
                      key={material.id}
                      className="border rounded-lg p-4 hover:border-indigo-500 transition-colors duration-200 bg-blue-50"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="text-md font-medium text-gray-900">{material.title}</h4>
                          <p className="text-sm text-gray-600 mt-1">{material.description}</p>
                        </div>
                        <a
                          href={material.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-4 flex items-center text-indigo-600 hover:text-indigo-500 transition-colors duration-200"
                          title="Download presentation"
                        >
                          <Download className="h-5 w-5" />
                        </a>
                      </div>
                    </div>
                  ))}
                  {presentations.length === 0 && (
                    <p className="text-gray-500 text-center py-4">No presentations available</p>
                  )}
                </div>
              </div>

              {/* Assignments Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 flex items-center">
                  <BookOpen className="h-5 w-5 mr-2 text-indigo-600" />
                  Assignments ({assignments.length})
                </h3>
                <div className="space-y-3">
                  {assignments.map((material) => (
                    <div
                      key={material.id}
                      className="border rounded-lg p-4 hover:border-indigo-500 transition-colors duration-200 bg-orange-50"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="text-md font-medium text-gray-900">{material.title}</h4>
                          <p className="text-sm text-gray-600 mt-1">{material.description}</p>
                          {material.dueDate && (
                            <p className="text-sm text-orange-600 mt-2 flex items-center font-medium">
                              <Clock className="h-4 w-4 mr-1" />
                              Due: {new Date(material.dueDate).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                        <FileText className="h-5 w-5 text-orange-500 ml-4" />
                      </div>
                    </div>
                  ))}
                  {assignments.length === 0 && (
                    <p className="text-gray-500 text-center py-4">No assignments available</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-lg shadow overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-200"
            onClick={() => setSelectedCourse(course)}
          >
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-lg font-medium text-gray-900">{course.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{course.instructor}</p>
              
              <div className="mt-4">
                <div className="relative pt-1">
                  <div className="flex mb-2 items-center justify-between">
                    <div className="text-xs font-semibold inline-block text-indigo-600">
                      Progress
                    </div>
                    <div className="text-xs font-semibold inline-block text-indigo-600">
                      {course.progress}%
                    </div>
                  </div>
                  <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-indigo-200">
                    <div
                      style={{ width: `${course.progress}%` }}
                      className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-500"
                    ></div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {course.students} students
                </div>
                <div className="flex items-center text-indigo-600">
                  <FileText className="h-4 w-4 mr-1" />
                  {course.materials.length} materials
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyCourses;