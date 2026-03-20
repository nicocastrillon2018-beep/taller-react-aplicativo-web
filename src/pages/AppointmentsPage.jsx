import { useState } from 'react';
import { useAppointments } from '../hooks/useAppointments';
import { useClientes } from '../hooks/useClientes';
import { useServices } from '../hooks/useServices';
import { toast } from 'react-hot-toast';

const statusLabels = {
  scheduled: { label: 'Agendada', className: 'bg-blue-100 text-blue-800' },
  completed: { label: 'Completada', className: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Cancelada', className: 'bg-red-100 text-red-800' },
};

const AppointmentsPage = () => {
  const {
    appointments,
    loading: loadingCitas,
    updateAppointmentStatusOptimistic,
    crearCita,
    eliminarCita
  } = useAppointments();

  const { clientes, loading: loadingClientes } = useClientes();
  const { services, loading: loadingServices } = useServices();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    client_id: '',
    service_id: '',
    date_time: '',
    notes: ''
  });

  // 🔥 FUNCIÓN CORRECTA
  const handleDelete = (cita) => {

    // ❌ NO permitir eliminar si está agendada
    if (cita.status === 'scheduled') {
      return toast.error('No puedes eliminar una cita agendada');
    }

    // ✅ confirmación bonita
    toast((t) => (
      <div className="flex flex-col gap-2">
        <span>¿Eliminar esta cita?</span>

        <div className="flex gap-2 justify-end">
          <button
            onClick={async () => {
              try {
                await eliminarCita(cita.id);
                toast.success('Cita eliminada');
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.client_id || !form.service_id || !form.date_time) {
      return toast.error('Por favor selecciona un paciente, servicio y fecha');
    }

    await crearCita(form);

    setForm({
      client_id: '',
      service_id: '',
      date_time: '',
      notes: ''
    });

    setShowForm(false);
  };

  if (loadingCitas || loadingClientes || loadingServices) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Citas</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow-lg transition duration-200"
        >
          {showForm ? 'Cancelar' : '+ Nueva Cita'}
        </button>
      </div>

      {showForm && (
        <form className="bg-white p-6 rounded-lg shadow mb-6 space-y-4 max-w-2xl" onSubmit={handleSubmit}>

          <select
            className="w-full p-2 border rounded"
            value={form.client_id}
            onChange={e => setForm({ ...form, client_id: e.target.value })}
          >
            <option value="">Seleccione un paciente...</option>
            {clientes.map(c => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>

          <select
            className="w-full p-2 border rounded"
            value={form.service_id}
            onChange={e => setForm({ ...form, service_id: e.target.value })}
          >
            <option value="">Seleccione un servicio...</option>
            {services
              .filter(s => s.is_active !== false)
              .map(s => (
                <option key={s.id} value={s.id}>
                  {s.name} - ${(s.price_cents / 100).toFixed(2)}
                </option>
              ))}
          </select>

          <input
            type="datetime-local"
            className="w-full p-2 border rounded"
            value={form.date_time}
            onChange={e => setForm({ ...form, date_time: e.target.value })}
          />

          <textarea
            className="w-full p-2 border rounded"
            value={form.notes}
            onChange={e => setForm({ ...form, notes: e.target.value })}
          />

          <button className="bg-indigo-600 text-white py-2 px-6 rounded">
            Confirmar Cita
          </button>
        </form>
      )}

      <div className="grid gap-4">
        {appointments.map((cita) => {
          const status = statusLabels[cita.status];

          return (
            <div key={cita.id} className="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center">

              <div>
                <p>{cita.clientes?.nombre}</p>
                <p>{cita.services?.name}</p>
              </div>

              <div className="flex gap-2">

                {/* 🔥 BOTÓN CORRECTO */}
                <button
                  onClick={() => handleDelete(cita)}
                  className={`text-sm ${
                    cita.status === 'scheduled'
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-red-500 hover:text-red-700'
                  }`}
                >
                  Eliminar
                </button>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AppointmentsPage;