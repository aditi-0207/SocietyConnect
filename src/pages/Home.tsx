import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { store } from '../utils/store';
import { Vote, Bell, ShieldCheck, Users } from 'lucide-react';
export function Home() {
  const session = store.getSession();
  if (session) {
    return (
      <Navigate
        to={session.role === 'admin' ? '/admin' : '/dashboard'}
        replace />);


  }
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] max-w-4xl mx-auto text-center">
      <div className="bg-indigo-100 p-4 rounded-full mb-6">
        <Vote className="h-12 w-12 text-indigo-600" />
      </div>
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
        Community Voting & Announcements
      </h1>
      <p className="text-xl text-gray-600 mb-10 max-w-2xl">
        A secure platform for housing societies to manage community decisions,
        share important announcements, and conduct fair voting.
      </p>

      <div className="grid sm:grid-cols-2 gap-6 w-full max-w-2xl mb-12">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col items-center text-center hover:shadow-md transition-shadow">
          <Users className="h-8 w-8 text-blue-500 mb-3" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            For Residents
          </h3>
          <p className="text-gray-600 text-sm mb-6 flex-1">
            Register your house, stay updated with announcements, and
            participate in community voting.
          </p>
          <div className="flex flex-col w-full gap-3 mt-auto">
            <Link
              to="/register"
              className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              
              Register House
            </Link>
            <Link
              to="/login"
              className="w-full inline-flex justify-center items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              
              Resident Login
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col items-center text-center hover:shadow-md transition-shadow">
          <ShieldCheck className="h-8 w-8 text-emerald-500 mb-3" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            For Administrators
          </h3>
          <p className="text-gray-600 text-sm mb-6 flex-1">
            Manage community events, create polls, and broadcast important
            announcements.
          </p>
          <div className="flex flex-col w-full gap-3 mt-auto">
            <Link
              to="/admin-login"
              className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900">
              
              Admin Access
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8 text-center border-t border-gray-200 pt-10 w-full">
        <div>
          <div className="flex justify-center mb-2">
            <Vote className="h-6 w-6 text-indigo-500" />
          </div>
          <h4 className="font-medium text-gray-900">Secure Voting</h4>
          <p className="text-sm text-gray-500 mt-1">
            One vote per registered house
          </p>
        </div>
        <div>
          <div className="flex justify-center mb-2">
            <Bell className="h-6 w-6 text-indigo-500" />
          </div>
          <h4 className="font-medium text-gray-900">Instant Updates</h4>
          <p className="text-sm text-gray-500 mt-1">
            Real-time community announcements
          </p>
        </div>
        <div>
          <div className="flex justify-center mb-2">
            <ShieldCheck className="h-6 w-6 text-indigo-500" />
          </div>
          <h4 className="font-medium text-gray-900">Transparent</h4>
          <p className="text-sm text-gray-500 mt-1">
            Clear visibility of voting results
          </p>
        </div>
      </div>
    </div>);

}