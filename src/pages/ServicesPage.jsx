import React, { useState } from 'react';
import { useServices } from '../hooks/useServices';
import { toast } from 'react-hot-toast';

const ServicesPage = () => {
  const { services, loading, crearServicio, eliminarServicio, toggleActivo } = useServices();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    duration_minutes: '',
    price_cents: '',
    is_active: true,
    description: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.duration_minutes || !form.price_cents) {
      return toast.error('Por favor llena nombre, duración y precio');
    }

    try {
      await crearServicio({
        ...form,
        duration_minutes: parseInt(form.duration_minutes),
        price_cents: Math.round(parseFloat(form.price_cents) * 100),
      });

      toast.success('Servicio creado');

      setForm({
        name: '',
        duration_minutes: '',
        price_cents: '',
        is_active: true,
        description: '',
      });

      setShowForm(false);

    } catch (error) {
      toast.error(error.message);
    }
  };

  // 🔥 FUNCIÓN NUEVA (SIN ALERT)
  const handleDeleteService = (service) => {
    toast((t) => (
      <div className="flex flex-col gap-2">
        <span>¿Eliminar servicio "{service.name}"?</span>

        <div className="flex gap-2 justify-end">
          <button
            onClick={async () => {
              try {
                await eliminarServicio(service.id);
                toast.success('Servicio eliminado');
              } catch (error) {
                toast.error(error.message);
              }
              toast.dismiss(t.id);
            }}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Sí
          </button>

          <button
            onClick={() => toast.dismiss(t.id)}
            className="bg-gray-300 px-3 py-1 rounded"
          >
            No
          </button>
        </div>
      </div>
    ));
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="p-6">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Servicios</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow-lg transition duration-200"
        >
          {showForm ? 'Cancelar' : '+ Nuevo Servicio'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-6 space-y-4">

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-medium mb-1">Nombre *</label>
              <input
                className="w-full p-2 border rounded"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Duración (min) *</label>
              <input
                type="number"
                min="1"
                className="w-full p-2 border rounded"
                value={form.duration_minutes}
                onChange={e => setForm({ ...form, duration_minutes: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Precio ($) *</label>
              <input
                type="number"
                min="0"
                step="0.01"
                className="w-full p-2 border rounded"
                value={form.price_cents}
                onChange={e => setForm({ ...form, price_cents: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Descripción</label>
              <input
                className="w-full p-2 border rounded"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
              />
            </div>

          </div>

          <button
            type="submit"
            className="bg-green-600 text-white py-2 px-6 rounded hover:bg-green-700 font-semibold"
          >
            Guardar Servicio
          </button>

        </form>
      )}

      {services.length === 0 ? (
        <p className="text-center text-gray-500 py-10">No hay servicios registrados.</p>
      ) : (
        <div className="grid gap-4">

          {services.map((service) => (

            <div
              key={service.id}
              className="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center"
            >

              <div>
                <p className="font-semibold text-gray-800">{service.name}</p>

                <p className="text-sm text-gray-500">
                  {service.duration_minutes} min · ${(service.price_cents / 100).toFixed(2)}
                </p>

                {service.description && (
                  <p className="text-xs text-gray-400 mt-1">
                    {service.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3">

                <button
                  onClick={() => toggleActivo(service.id, service.is_active)}
                  className={`text-xs px-3 py-1 rounded-full font-medium transition ${
                    service.is_active
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {service.is_active ? 'Activo' : 'Inactivo'}
                </button>

                {/* 🔥 BOTÓN CORREGIDO */}
                <button
                  onClick={() => handleDeleteService(service)}
                  className="text-red-600 hover:text-red-800 text-sm font-medium"
                >
                  Eliminar
                </button>

              </div>

            </div>

          ))}

        </div>
      )}
    </div>
  );
};

export default ServicesPage;