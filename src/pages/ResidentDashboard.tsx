import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { store, Event } from '../utils/store';
import { Vote, Bell, CheckCircle2, AlertCircle } from 'lucide-react';
export function ResidentDashboard() {
  const session = store.getSession();
  const [events, setEvents] = useState<Event[]>([]);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  useEffect(() => {
    loadData();
  }, []);
  const loadData = () => {
    setEvents(store.getEvents());
  };
  if (!session || session.role !== 'resident') {
    return <Navigate to="/login" replace />;
  }
  const handleVote = (eventId: string, optionId: string) => {
    try {
      setError('');
      setSuccessMsg('');
      store.vote(eventId, optionId, session.userId);
      setSuccessMsg('Vote recorded successfully!');
      loadData();
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to record vote');
    }
  };
  const hasVoted = (event: Event) => {
    return event.options.some((opt) => opt.votes.includes(session.userId));
  };
  const getVotedOptionId = (event: Event) => {
    const option = event.options.find((opt) =>
    opt.votes.includes(session.userId)
    );
    return option ? option.id : null;
  };
  const calculateTotalVotes = (event: Event) => {
    return event.options.reduce((total, opt) => total + opt.votes.length, 0);
  };
  const activePolls = events.filter(
    (e) => e.type === 'vote' && e.status === 'active'
  );
  const announcements = events.filter((e) => e.type === 'announcement');
  const closedPolls = events.filter(
    (e) => e.type === 'vote' && e.status === 'closed'
  );
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Resident Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Welcome, House {session.houseNumber}
        </p>
      </div>

      {error &&
      <div className="bg-red-50 border border-red-200 rounded-md p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-red-500 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      }

      {successMsg &&
      <div className="bg-green-50 border border-green-200 rounded-md p-4 flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
          <p className="text-sm text-green-700">{successMsg}</p>
        </div>
      }

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Active Polls */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
              <Vote className="h-5 w-5 text-indigo-600" />
              <h2 className="text-lg font-semibold text-gray-900">
                Active Polls
              </h2>
              <span className="ml-auto bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {activePolls.length}
              </span>
            </div>

            {activePolls.length === 0 ?
            <div className="p-8 text-center text-gray-500 text-sm">
                No active polls at the moment.
              </div> :

            <ul className="divide-y divide-gray-200">
                {activePolls.map((poll) => {
                const userVoted = hasVoted(poll);
                const votedOptionId = getVotedOptionId(poll);
                return (
                  <li key={poll.id} className="p-6">
                      <div className="mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {poll.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {poll.description}
                        </p>
                        <p className="text-xs text-gray-400 mt-2">
                          Posted on{' '}
                          {new Date(poll.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="space-y-3">
                        {poll.options.map((option) => {
                        const isSelected = votedOptionId === option.id;
                        return (
                          <button
                            key={option.id}
                            onClick={() => handleVote(poll.id, option.id)}
                            className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${isSelected ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'} flex items-center justify-between group`}>
                            
                              <span
                              className={`font-medium ${isSelected ? 'text-indigo-900' : 'text-gray-700'}`}>
                              
                                {option.label}
                              </span>
                              <div
                              className={`w-5 h-5 rounded-full border flex items-center justify-center ${isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300 group-hover:border-indigo-400'}`}>
                              
                                {isSelected &&
                              <div className="w-2 h-2 bg-white rounded-full" />
                              }
                              </div>
                            </button>);

                      })}
                      </div>
                      {userVoted &&
                    <p className="text-sm text-green-600 mt-3 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" /> You have voted on
                          this poll. You can change your vote while it's active.
                        </p>
                    }
                    </li>);

              })}
              </ul>
            }
          </div>

          {/* Closed Polls Results */}
          {closedPolls.length > 0 &&
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden opacity-80">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h2 className="text-lg font-semibold text-gray-900">
                  Past Poll Results
                </h2>
              </div>
              <ul className="divide-y divide-gray-200">
                {closedPolls.map((poll) =>
              <li key={poll.id} className="p-6">
                    <h3 className="text-md font-semibold text-gray-900 mb-1">
                      {poll.title}
                    </h3>
                    <div className="space-y-3 mt-4">
                      {poll.options.map((option) => {
                    const totalVotes = calculateTotalVotes(poll);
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
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                            className="bg-gray-500 h-2 rounded-full"
                            style={{
                              width: `${percentage}%`
                            }}>
                          </div>
                            </div>
                          </div>);

                  })}
                    </div>
                  </li>
              )}
              </ul>
            </div>
          }
        </div>

        {/* Right Column: Announcements */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-amber-50 flex items-center gap-2">
              <Bell className="h-5 w-5 text-amber-600" />
              <h2 className="text-lg font-semibold text-gray-900">
                Announcements
              </h2>
            </div>

            {announcements.length === 0 ?
            <div className="p-8 text-center text-gray-500 text-sm">
                No new announcements.
              </div> :

            <ul className="divide-y divide-gray-200">
                {announcements.map((announcement) =>
              <li
                key={announcement.id}
                className="p-5 hover:bg-gray-50 transition-colors">
                
                    <h3 className="font-medium text-gray-900 mb-1">
                      {announcement.title}
                    </h3>
                    <p className="text-sm text-gray-600 whitespace-pre-wrap">
                      {announcement.description}
                    </p>
                    <p className="text-xs text-gray-400 mt-3">
                      {new Date(announcement.createdAt).toLocaleDateString()}
                    </p>
                  </li>
              )}
              </ul>
            }
          </div>
        </div>
      </div>
    </div>);

}