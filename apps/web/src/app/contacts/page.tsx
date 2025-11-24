'use client';

import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ContactsPage() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  const { data, isLoading } = useQuery({
    queryKey: ['contacts'],
    queryFn: async () => {
      const response = await api.get('/contacts');
      return response.data;
    },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Contacts</h1>
          <button
            onClick={() => router.push('/dashboard')}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900"
          >
            Back to Dashboard
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {isLoading ? (
          <p className="text-gray-500">Loading contacts...</p>
        ) : (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4">
                All Contacts ({data?.meta?.total || 0})
              </h2>
              {data?.data && data.data.length > 0 ? (
                <div className="space-y-4">
                  {data.data.map((contact: any) => (
                    <div
                      key={contact.id}
                      className="border rounded-lg p-4 hover:bg-gray-50"
                    >
                      <h3 className="font-medium">{contact.fullName}</h3>
                      {contact.primaryEmail && (
                        <p className="text-sm text-gray-600">
                          {contact.primaryEmail}
                        </p>
                      )}
                      {contact.company && (
                        <p className="text-sm text-gray-500">
                          {contact.company}
                          {contact.title && ` • ${contact.title}`}
                        </p>
                      )}
                      {contact.contactTags && contact.contactTags.length > 0 && (
                        <div className="mt-2 flex gap-2">
                          {contact.contactTags.map((ct: any) => (
                            <span
                              key={ct.tag.id}
                              className="px-2 py-1 text-xs rounded"
                              style={{
                                backgroundColor: `${ct.tag.color}20`,
                                color: ct.tag.color,
                              }}
                            >
                              {ct.tag.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No contacts yet.</p>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

