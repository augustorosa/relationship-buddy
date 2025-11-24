'use client';

import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  const { data: contacts, isLoading: contactsLoading } = useQuery({
    queryKey: ['contacts'],
    queryFn: async () => {
      const response = await api.get('/contacts');
      return response.data;
    },
  });

  const { data: cadenceTasks, isLoading: tasksLoading } = useQuery({
    queryKey: ['cadence-tasks'],
    queryFn: async () => {
      const response = await api.get('/cadence/tasks');
      return response.data;
    },
  });

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Relationship Buddy</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Weekly Suggestions */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">
                Weekly Suggestions
              </h2>
              {tasksLoading ? (
                <p className="text-gray-500">Loading tasks...</p>
              ) : cadenceTasks && cadenceTasks.length > 0 ? (
                <div className="space-y-4">
                  {cadenceTasks.map((task: any) => (
                    <div
                      key={task.id}
                      className="border rounded-lg p-4 hover:bg-gray-50"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium">
                            {task.contact.fullName}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {task.actionType} - {task.contact.primaryEmail}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {task.selectionReason}
                          </p>
                        </div>
                        <span
                          className={`px-2 py-1 text-xs rounded ${
                            task.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                          }`}
                        >
                          {task.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">
                    No weekly tasks generated yet.
                  </p>
                  <button
                    onClick={async () => {
                      await api.post('/cadence/generate');
                      window.location.reload();
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Generate Weekly Tasks
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Contacts Summary */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Contacts</h2>
            {contactsLoading ? (
              <p className="text-gray-500">Loading...</p>
            ) : (
              <div>
                <p className="text-3xl font-bold mb-2">
                  {contacts?.meta?.total || 0}
                </p>
                <p className="text-sm text-gray-600">Total contacts</p>
                <button
                  onClick={() => router.push('/contacts')}
                  className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  View All Contacts
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

