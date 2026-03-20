import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div className="text-center py-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Bienvenido al sistema</h2>
      <p className="text-gray-500 mb-10">{user?.email}</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
        <Link
          to="/dashboard/clients"
          className="bg-white p-8 rounded-lg shadow hover:shadow-md transition text-center group"
        >
          <span className="text-5xl">👤</span>
          <p className="mt-3 font-semibold text-gray-700 group-hover:text-blue-600 text-lg">Clientes</p>
        </Link>
        <Link
          to="/dashboard/services"
          className="bg-white p-8 rounded-lg shadow hover:shadow-md transition text-center group"
        >
          <span className="text-5xl">💆</span>
          <p className="mt-3 font-semibold text-gray-700 group-hover:text-blue-600 text-lg">Servicios</p>
        </Link>
        <Link
          to="/dashboard/appointments"
          className="bg-white p-8 rounded-lg shadow hover:shadow-md transition text-center group"
        >
          <span className="text-5xl">📅</span>
          <p className="mt-3 font-semibold text-gray-700 group-hover:text-blue-600 text-lg">Citas</p>
        </Link>
      </div>
    </div>
  );
};

export default HomePage;
