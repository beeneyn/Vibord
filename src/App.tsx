// src/App.tsx
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from './firebaseConfig';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar'; // Check your casing!
import Login from './components/Login';
import Board from './components/Board';

export default function App() {
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="flex bg-gray-100 font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col h-screen">
        <TopBar user={user} />

        <div className="flex-1 p-6 overflow-y-auto">
          {/* 1. PASS THE USER OBJECT AS A PROP */}
          <Board user={user} />
        </div>
      </main>
    </div>
  );
}