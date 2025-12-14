import React from 'react';
import { useApp } from '../store';
import { LayoutDashboard, Users, Moon, Sun, FileText } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { darkMode, toggleDarkMode } = useApp();
  const location = useLocation();

  const navItems = [
    { label: 'Cotações', path: '/', icon: <FileText size={20} /> },
    { label: 'Fornecedores', path: '/fornecedores', icon: <Users size={20} /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar / Mobile Header */}
      <aside className="bg-white dark:bg-gray-800 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-700 w-full md:w-64 flex-shrink-0 sticky top-0 z-10 md:h-screen">
        <div className="p-4 flex justify-between items-center md:block">
          <div className="flex items-center space-x-2 text-primary-600 dark:text-primary-500 font-bold text-xl">
            <LayoutDashboard />
            <span>AutoCotação</span>
          </div>
          <button onClick={toggleDarkMode} className="md:hidden p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <nav className="p-4 flex md:flex-col space-x-4 md:space-x-0 md:space-y-2 overflow-x-auto">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive(item.path)
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 font-medium'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="hidden md:block absolute bottom-4 left-4 right-4">
          <button
            onClick={toggleDarkMode}
            className="flex items-center justify-center w-full space-x-2 p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            <span>{darkMode ? 'Modo Claro' : 'Modo Escuro'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
