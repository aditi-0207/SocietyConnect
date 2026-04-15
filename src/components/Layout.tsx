import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { store } from '../utils/store';
import { Home, LogOut, User, Shield } from 'lucide-react';
export function Layout({ children }: {children: React.ReactNode;}) {
  const navigate = useNavigate();
  const location = useLocation();
  const session = store.getSession();
  const handleLogout = () => {
    store.setSession(null);
    navigate('/');
  };
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                <Home className="h-6 w-6 text-indigo-600" />
                <span className="font-bold text-xl text-gray-900">
                  HousingVotes
                </span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              {session ?
              <>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-sm font-medium text-gray-700">
                    {session.role === 'admin' ?
                  <>
                        <Shield className="h-4 w-4 text-indigo-600" /> Admin
                      </> :

                  <>
                        <User className="h-4 w-4 text-indigo-600" /> House{' '}
                        {session.houseNumber}
                      </>
                  }
                  </div>
                  <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors">
                  
                    <LogOut className="h-5 w-5" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </> :

              <div className="flex items-center gap-3">
                  {location.pathname !== '/login' &&
                location.pathname !== '/register' &&
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-gray-900 font-medium text-sm">
                  
                        Resident Login
                      </Link>
                }
                  {location.pathname !== '/admin-login' &&
                <Link
                  to="/admin-login"
                  className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">
                  
                      Admin Access
                    </Link>
                }
                </div>
              }
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} HousingVotes System. All rights
          reserved.
        </div>
      </footer>
    </div>);

}