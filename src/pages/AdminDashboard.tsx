import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { store, Event, VoteOption } from '../utils/store';
import {
  Plus,
  Trash2,
  Users,
  Vote,
  Bell,
  CheckCircle2,
  XCircle,
  BarChart3 } from
'lucide-react';
export function AdminDashboard() {
  const session = store.getSession();
  const [events, setEvents] = useState<Event[]>([]);
  const [housesCount, setHousesCount] = useState(0);
  const [showCreateModal, setShowCreateModal] = useState(false);
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'vote' | 'announcement'>('vote');
  const [options, setOptions] = useState<string[]>(['Yes', 'No']);
  useEffect(() => {
    loadData();
  }, []);
  const loadData = () => {
    setEvents(store.getEvents());
    setHousesCount(store.getHouses().length);
  };
  if (!session || session.role !== 'admin') {
    return <Navigate to="/admin-login" replace />;
  }
  const handleAddOption = () => {
    setOptions([...options, '']);
  };
  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };
  const handleRemoveOption = (index: number) => {
    const newOptions = options.filter((_, i) => i !== index);
    setOptions(newOptions);
  };
  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const eventOptions: VoteOption[] =
    type === 'vote' ?
    options.
    filter((o) => o.trim() !== '').
    map((o) => ({
      id: Math.random().toString(36).substr(2, 9),
      label: o,
      votes: []
    })) :
    [];
    store.addEvent({
      title,
      description,
      type,
      status: 'active',
      options: eventOptions
    });
    setShowCreateModal(false);
    setTitle('');
    setDescription('');
    setType('vote');
    setOptions(['Yes', 'No']);
    loadData();
  };
  const handleToggleStatus = (event: Event) => {
    store.updateEvent({
      ...event,
      status: event.status === 'active' ? 'closed' : 'active'
    });
    loadData();
  };
  const handleDeleteEvent = (id: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      store.deleteEvent(id);
      loadData();
    }
  };
  const calculateTotalVotes = (options: VoteOption[]) => {
    return options.reduce((total, opt) => total + opt.votes.length, 0);
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage events, announcements, and view results.
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-sm">
          
          <Plus className="h-4 w-4" />
          Create New
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-lg">
            <Users className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">
              Registered Houses
            </p>
            <p className="text-2xl font-bold text-gray-900">{housesCount}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="bg-indigo-100 p-3 rounded-lg">
            <Vote className="h-6 w-6 text-indigo-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Active Polls</p>
            <p className="text-2xl font-bold text-gray-900">
              {
              events.filter((e) => e.type === 'vote' && e.status === 'active').
              length
              }
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="bg-amber-100 p-3 rounded-lg">
            <Bell className="h-6 w-6 text-amber-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Announcements</p>
            <p className="text-2xl font-bold text-gray-900">
              {events.filter((e) => e.type === 'announcement').length}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Activity
          </h2>
        </div>

        {events.length === 0 ?
        <div className="p-12 text-center">
            <div className="mx-auto h-12 w-12 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <BarChart3 className="h-6 w-6 text-gray-400" />
            </div>
            <h3 className="text-sm font-medium text-gray-900">No events yet</h3>
            <p className="text-sm text-gray-500 mt-1">
              Get started by creating a new poll or announcement.
            </p>
          </div> :

        <ul className="divide-y divide-gray-200">
            {events.map((event) =>
          <li
            key={event.id}
            className="p-6 hover:bg-gray-50 transition-colors">
            
                <div className="flex flex-col sm:flex-row gap-4 justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${event.type === 'vote' ? 'bg-indigo-100 text-indigo-800' : 'bg-amber-100 text-amber-800'}`}>
                    
                        {event.type === 'vote' ?
                    <Vote className="w-3 h-3 mr-1" /> :

                    <Bell className="w-3 h-3 mr-1" />
                    }
                        {event.type === 'vote' ? 'Poll' : 'Announcement'}
                      </span>
                      {event.type === 'vote' &&
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${event.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    
                          {event.status === 'active' ? 'Active' : 'Closed'}
                        </span>
                  }
                      <span className="text-xs text-gray-500">
                        {new Date(event.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {event.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {event.description}
                    </p>

                    {event.type === 'vote' &&
                <div className="space-y-3 mt-4 max-w-2xl">
                        {event.options.map((option) => {
                    const totalVotes = calculateTotalVotes(event.options);
                    const percentage =
                    totalVotes === 0 ?
                    0 :
                    Math.round(
                      option.votes.length / totalVotes * 100
                    );
                    return (
                      <div key={option.id} className="relative">
                              <div className="flex justify-between text-sm mb-1">
                                <span className="font-medium text-gray-700">
                                  {option.label}
                                </span>
                                <span className="text-gray-500">
                                  {option.votes.length} votes ({percentage}%)
                                </span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2.5">
                                <div
                            className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500"
                            style={{
                              width: `${percentage}%`
                            }}>
                          </div>
                              </div>
                            </div>);

                  })}
                        <div className="text-xs text-gray-500 mt-2 text-right">
                          Total votes: {calculateTotalVotes(event.options)} /{' '}
                          {housesCount} houses
                        </div>
                      </div>
                }
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end gap-2 border-t sm:border-t-0 pt-4 sm:pt-0">
                    {event.type === 'vote' &&
                <button
                  onClick={() => handleToggleStatus(event)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md border ${event.status === 'active' ? 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50' : 'border-green-300 text-green-700 bg-green-50 hover:bg-green-100'}`}>
                  
                        {event.status === 'active' ?
                  <>
                            <XCircle className="w-4 h-4" /> Close Poll
                          </> :

                  <>
                            <CheckCircle2 className="w-4 h-4" /> Reopen Poll
                          </>
                  }
                      </button>
                }
                    <button
                  onClick={() => handleDeleteEvent(event.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md border border-red-200 text-red-600 bg-red-50 hover:bg-red-100">
                  
                      <Trash2 className="w-4 h-4" /> Delete
                    </button>
                  </div>
                </div>
              </li>
          )}
          </ul>
        }
      </div>

      {/* Create Modal */}
      {showCreateModal &&
      <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
            <div
            className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
            onClick={() => setShowCreateModal(false)}>
          </div>

            <div className="relative inline-block w-full max-w-lg p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
              <div className="flex justify-between items-center mb-5">
                <h3 className="text-lg font-medium leading-6 text-gray-900">
                  Create New Item
                </h3>
                <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-500">
                
                  <XCircle className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleCreateEvent} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                      type="radio"
                      checked={type === 'vote'}
                      onChange={() => setType('vote')}
                      className="text-indigo-600 focus:ring-indigo-500" />
                    
                      <span className="text-sm text-gray-700">Voting Poll</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                      type="radio"
                      checked={type === 'announcement'}
                      onChange={() => setType('announcement')}
                      className="text-indigo-600 focus:ring-indigo-500" />
                    
                      <span className="text-sm text-gray-700">
                        Announcement
                      </span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Title
                  </label>
                  <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border p-2"
                  placeholder="Enter title" />
                
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border p-2"
                  placeholder="Enter details..." />
                
                </div>

                {type === 'vote' &&
              <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Voting Options
                    </label>
                    <div className="space-y-2">
                      {options.map((option, index) =>
                  <div key={index} className="flex gap-2">
                          <input
                      type="text"
                      required
                      value={option}
                      onChange={(e) =>
                      handleOptionChange(index, e.target.value)
                      }
                      className="flex-1 border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border p-2"
                      placeholder={`Option ${index + 1}`} />
                    
                          {options.length > 2 &&
                    <button
                      type="button"
                      onClick={() => handleRemoveOption(index)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-md">
                      
                              <Trash2 className="w-5 h-5" />
                            </button>
                    }
                        </div>
                  )}
                    </div>
                    <button
                  type="button"
                  onClick={handleAddOption}
                  className="mt-2 text-sm text-indigo-600 font-medium hover:text-indigo-500 flex items-center gap-1">
                  
                      <Plus className="w-4 h-4" /> Add Option
                    </button>
                  </div>
              }

                <div className="mt-6 flex justify-end gap-3">
                  <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                  
                    Cancel
                  </button>
                  <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                  
                    Create {type === 'vote' ? 'Poll' : 'Announcement'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      }
    </div>);

}