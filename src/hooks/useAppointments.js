import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { citasService } from '../services/citas';
import { toast } from 'react-hot-toast';

export const useAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const cargarCitas = async () => {
    try {
      setLoading(true);
      const data = await citasService.listar();
      setAppointments(data || []);
    } catch (err) {
      toast.error(`Error al cargar las citas: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarCitas();

    const channel = supabase
      .channel('appointments_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'appointments' },
        async () => {
          await cargarCitas();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const updateAppointmentStatusOptimistic = async (appointmentId, newStatus) => {
    const previousAppointments = [...appointments];

    setAppointments(prev =>
      prev.map(a =>
        a.id === appointmentId ? { ...a, status: newStatus } : a
      )
    );

    try {
      await citasService.actualizarEstado(appointmentId, newStatus);
      toast.success('Cita actualizada con éxito');
    } catch (error) {
      setAppointments(previousAppointments);
      toast.error(`Error al actualizar: ${error.message}`);
    }
  };

  const crearCita = async (nuevaCita) => {
    try {
      await citasService.crear(nuevaCita);
      toast.success('¡Cita agendada correctamente!');
    } catch (err) {
      toast.error('No se pudo agendar: ' + err.message);
    }
  };

  const eliminarCita = async (id) => {
    try {
      await citasService.eliminar(id);
      toast.success('Cita eliminada');
    } catch (err) {
      toast.error(err.message || 'Error al eliminar la cita');
    }
  };

  return {
    appointments,
    loading,
    updateAppointmentStatusOptimistic,
    crearCita,
    eliminarCita,
    cargarCitas
  };
};