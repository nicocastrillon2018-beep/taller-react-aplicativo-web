import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { servicesApi } from '../services/services.api';
import { toast } from 'react-hot-toast';

export const useServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchServices = async () => {
    try {
      const data = await servicesApi.listar();
      setServices(data);
    } catch (error) {
      toast.error(`Error al cargar los servicios: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();

    // Suscripción realtime con deduplicación por id
    const channel = supabase
      .channel('services_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'services' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setServices(prev => {
              const exists = prev.find(s => s.id === payload.new.id);
              return exists
                ? prev.map(s => s.id === payload.new.id ? payload.new : s)
                : [...prev, payload.new];
            });
          }
          if (payload.eventType === 'UPDATE') {
            setServices(prev =>
              prev.map(s => s.id === payload.new.id ? payload.new : s)
            );
          }
          if (payload.eventType === 'DELETE') {
            setServices(prev => prev.filter(s => s.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  const crearServicio = async (datos) => {
    try {
      await servicesApi.crear(datos);
      toast.success('Servicio creado exitosamente');
    } catch (err) {
      toast.error(err.message || 'Error al crear el servicio');
    }
  };

  const eliminarServicio = async (id) => {
    try {
      await servicesApi.eliminar(id);
      toast.success('Servicio eliminado');
    } catch (err) {
      toast.error(err.message || 'No se puede eliminar: tiene citas asociadas');
    }
  };

  // Optimistic update: toggle is_active con rollback
  const toggleActivo = async (id, currentValue) => {
    const previousServices = [...services];
    setServices(prev =>
      prev.map(s => s.id === id ? { ...s, is_active: !currentValue } : s)
    );
    try {
      await servicesApi.actualizar(id, { is_active: !currentValue });
      toast.success(`Servicio ${!currentValue ? 'activado' : 'desactivado'}`);
    } catch (err) {
      setServices(previousServices);
      toast.error(err.message || 'Error al actualizar el servicio');
    }
  };

  return { services, loading, crearServicio, eliminarServicio, toggleActivo, fetchServices };
};
