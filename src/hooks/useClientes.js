//este hook se encargará de llamar el API, manejar el estado de carga,
//manejar errores y almacenar los clientes en el estado local

import { useState, useEffect } from 'react';
import { clientService } from '../services/cliente';
import { supabase } from '../lib/supabase';
import { toast } from 'react-hot-toast';

export const useClientes = () => {

  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //1. función para cargar los clientes
  const cargarClientes = async () => {
    try {

      setLoading(true);

      const data = await clientService.listar();

      setClientes(data);

    } catch (error) {

      setError(error.message);
      toast.error('Error al cargar los clientes: ' + error.message);

    } finally {

      setLoading(false);

    }
  };

  //2. escuchar cambios en tiempo real
  useEffect(() => {

    cargarClientes();

    const channel = supabase
      .channel('cambios-clientes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'clientes' },
        (payload) => {

          if (payload.eventType === 'INSERT') {

            setClientes(prev => {
              const exists = prev.find(c => c.id === payload.new.id);
              return exists
                ? prev.map(c => c.id === payload.new.id ? payload.new : c)
                : [...prev, payload.new];
            });

          } else if (payload.eventType === 'UPDATE') {

            setClientes(prev =>
              prev.map(cliente =>
                cliente.id === payload.new.id ? payload.new : cliente
              )
            );

          } else if (payload.eventType === 'DELETE') {

            setClientes(prev =>
              prev.filter(cliente => cliente.id !== payload.old.id)
            );

          }

        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };

  }, []);

  //3. eliminar cliente
  const eliminarCliente = async (id) => {
    try {

      await clientService.eliminar(id);

      toast.success('Cliente eliminado exitosamente');

    } catch (err) {

      toast.error(err.message || "Error al eliminar el cliente");

    }
  };

  return {
    clientes,
    loading,
    error,
    eliminarCliente,
    cargarClientes
  };

};
