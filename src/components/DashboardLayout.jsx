import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { Toaster } from "sileo";


const DashboardLayout = () => {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    <Toaster
      options={{
            fill: "#171717",
            styles: { description: "text-white/75!" },
          }}
    />
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-700">🏥 Consultorio Don López</h1>
          <div className="flex gap-6">
            <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 font-medium">Inicio</Link>
            <Link to="/dashboard/clients" className="text-gray-600 hover:text-blue-600 font-medium">Clientes</Link>
            <Link to="/dashboard/services" className="text-gray-600 hover:text-blue-600 font-medium">Servicios</Link>
            <Link to="/dashboard/appointments" className="text-gray-600 hover:text-blue-600 font-medium">Citas</Link>
            <button onClick={handleSignOut} className="text-red-500 hover:text-red-700 font-medium">
              Salir
            </button>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-6 py-6">
        <Outlet />
      </main>
    </div>
  );
};



export default DashboardLayout;
