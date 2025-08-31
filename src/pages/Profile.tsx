import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Mail, Phone, MapPin, Book, Calendar } from 'lucide-react';

const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
        <div className="relative px-6 pb-6">
          <div className="flex items-center">
            <div className="relative -mt-16">
              <img
                className="h-32 w-32 rounded-full border-4 border-white bg-white"
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || '')}&background=random`}
                alt={user?.name}
              />
            </div>
            <div className="ml-6 -mt-6">
              <h1 className="text-2xl font-bold text-gray-900">{user?.name}</h1>
              <p className="text-sm text-gray-500">Student</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center text-gray-600">
                <Mail className="h-5 w-5 mr-2" />
                {user?.email}
              </div>
              <div className="flex items-center text-gray-600">
                <Phone className="h-5 w-5 mr-2" />
                +1 (555) 123-4567
              </div>
              <div className="flex items-center text-gray-600">
                <MapPin className="h-5 w-5 mr-2" />
                San Francisco, CA
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center text-gray-600">
                <Book className="h-5 w-5 mr-2" />
                Computer Science Major
              </div>
              <div className="flex items-center text-gray-600">
                <Calendar className="h-5 w-5 mr-2" />
                Joined January 2024
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Academic Progress</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-indigo-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-indigo-600">3.8</div>
            <div className="text-sm text-gray-500">GPA</div>
          </div>
          <div className="bg-indigo-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-indigo-600">45</div>
            <div className="text-sm text-gray-500">Credits Completed</div>
          </div>
          <div className="bg-indigo-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-indigo-600">85%</div>
            <div className="text-sm text-gray-500">Course Completion Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;