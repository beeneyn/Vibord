import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebaseConfig';
import vibleIcon from '../assets/logonew.svg';

export default function Login() {
  
  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Error signing in with Google: ", error);
    }
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-gray-100">
      <div className="flex flex-col items-center rounded-lg bg-white p-8 shadow-lg">
        <img src={vibleIcon} alt="Vible logo" className="h-24 w-auto" />
        <h1 className="mt-4 text-2xl font-semibold text-gray-800">
          Welcome to Vibord
        </h1>
        <p className="mt-2 text-gray-600">
          Sign in to access your projects.
        </p>
        <button
          onClick={signInWithGoogle}
          className="mt-6 flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-white shadow-md hover:bg-indigo-700"
        >
          Sign in with Google
        </button>
      </div>
    </div>
  );
}