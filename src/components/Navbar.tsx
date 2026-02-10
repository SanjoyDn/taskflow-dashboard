'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const isActive = (path: string) => pathname === path;

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-8">
            <Link
              href="/dashboard"
              className="text-xl font-semibold text-blue-600"
            >
              TaskFlow
            </Link>

            <nav className="hidden sm:flex gap-6">
              <Link
                href="/dashboard"
                className={`text-sm font-medium ${
                  isActive('/dashboard')
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                } pb-1`}
              >
                Tasks
              </Link>

              <Link
                href="/dashboard/profile"
                className={`text-sm font-medium ${
                  isActive('/dashboard/profile')
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                } pb-1`}
              >
                Profile
              </Link>
            </nav>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              {user?.name || user?.email}
            </span>

            <button
              onClick={handleLogout}
              className="text-sm px-3 py-1.5 rounded-md bg-red-50 text-red-600 hover:bg-red-100"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
