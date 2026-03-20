import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {

  const navigate = useNavigate(); // 🔥 FALTABA ESTO

  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      return toast.error('Completa todos los campos');
    }

    try {
      setLoading(true);

      if (isRegister) {
        // REGISTRO
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) throw error;

        toast.success('Usuario registrado');

      } else {
        // LOGIN
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        toast.success('Bienvenido 🚀');

        // 🔥 ESTO ES LO QUE TE FALTABA
        navigate('/dashboard');
      }

    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center">

      <div className="bg-white p-8 rounded-lg shadow-md w-96">

        <h1 className="text-2xl font-bold text-center text-blue-700 mb-2">
          Consultorio Don López
        </h1>

        <h2 className="text-center text-gray-600 mb-6">
          {isRegister ? 'Crear Cuenta' : 'Iniciar Sesión'}
        </h2>

        <form onSubmit={handleAuth} className="space-y-4">

          <input
            type="email"
            placeholder="Correo electrónico"
            className="w-full p-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            className="w-full p-2 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
          >
            {loading
              ? 'Cargando...'
              : isRegister
              ? 'Registrarse'
              : 'Iniciar sesión'}
          </button>

        </form>

        <p className="text-center text-sm mt-4">
          {isRegister ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'}{' '}
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-blue-600 font-bold"
          >
            {isRegister ? 'Iniciar sesión' : 'Registrarse'}
          </button>
        </p>

      </div>
    </div>
  );
};

export default LoginPage;