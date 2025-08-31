import React from 'react';
import { Bell, MessageSquare, BookOpen, Clock } from 'lucide-react';
import { Notification } from '../types';

const Notifications: React.FC = () => {
  const notifications: Notification[] = [
    {
      id: 1,
      type: 'assignment',
      title: 'New Assignment Posted',
      message: 'React Fundamentals Quiz has been posted',
      time: '2 hours ago',
      icon: BookOpen
    },
    {
      id: 2,
      type: 'reminder',
      title: 'Assignment Due Soon',
      message: 'Database Design Project is due in 2 days',
      time: '5 hours ago',
      icon: Clock
    },
    {
      id: 3,
      type: 'message',
      title: 'New Message',
      message: 'Prof. Chen posted a new announcement',
      time: '1 day ago',
      icon: MessageSquare
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
        <button className="text-sm text-indigo-600 hover:text-indigo-500">
          Mark all as read
        </button>
      </div>

      <div className="bg-white shadow rounded-lg divide-y divide-gray-200">
        {notifications.map((notification) => {
          const Icon = notification.icon;
          return (
            <div
              key={notification.id}
              className="p-4 hover:bg-gray-50 transition duration-150 ease-in-out"
            >
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-indigo-600" />
                  </div>
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {notification.title}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    {notification.message}
                  </p>
                  <p className="mt-2 text-xs text-gray-400">
                    {notification.time}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Notifications;