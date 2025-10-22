import { auth } from '../firebaseConfig';
import type { User } from '../types'; // Import our User type
import { Bell } from 'lucide-react'; // <-- 1. IMPORT THE ICON

// We pass the user object as a "prop"
interface TopBarProps {
  user: User;
}

export default function TopBar({ user }: TopBarProps) {
  return (
    <header className="bg-white border-b border-gray-200 p-4 flex justify-between items-center">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          Project: Q4 Website Redesign
        </h2>
      </div>
      <div className="flex items-center space-x-4">
        <input
          type="search"
          placeholder="Search..."
          className="px-3 py-1 border border-gray-300 rounded-md text-sm"
        />
        <button className="text-gray-500"><Bell size={20} /></button>
        {/* We use the user's photo or initials */}
        {user.photoURL ? (
          <img
            src={user.photoURL}
            alt="Profile"
            className="w-8 h-8 rounded-full cursor-pointer"
            onClick={() => auth.signOut()}
            title="Sign Out"
          />
        ) : (
          <div 
            className="w-8 h-8 bg-blue-500 rounded-full text-white flex items-center justify-center font-bold cursor-pointer"
            onClick={() => auth.signOut()}
            title="Sign Out"
          >
            {user.displayName?.charAt(0) || user.email?.charAt(0)}
          </div>
        )}
      </div>
    </header>
  );
}