import vibleIcon from '../assets/logonew.svg';

export default function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 bg-white border-r border-gray-200 h-screen">
      <div className="p-4 flex items-center">
        <img src={vibleIcon} alt="Vible logo" className="h-16 w-64 mr-2" />
      </div>
      <nav className="p-2">
        <a href="#" className="block px-4 py-2 text-gray-700 rounded-md hover:bg-gray-100">Dashboard</a>
        <a href="#" className="block px-4 py-2 mt-1 text-white bg-indigo-600 rounded-md">Projects</a>
        <a href="#" className="block px-4 py-2 mt-1 text-gray-700 rounded-md hover:bg-gray-100">Teams</a>
        <a href="#" className="block px-4 py-2 mt-1 text-gray-700 rounded-md hover:bg-gray-100">Settings</a>
      </nav>
    </aside>
  );
}