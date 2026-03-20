import { supabase } from '../lib/supabase';

export const citasService = {

  // 🔹 LISTAR CITAS (ARREGLADO 🔥)
  async listar() {

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Usuario no autenticado');

    const { data, error } = await supabase
      .from('appointments')
      .select(`
        *,
        clients!appointments_client_id_fkey(*),
        services!appointments_service_id_fkey(*)
      `)
      .eq('user_id', user.id)
      .order('date_time', { ascending: true });

    if (error) throw error;

    return data;
  },

  // 🔹 CREAR CITA
  async crear(citaData) {

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Usuario no autenticado');

    const { error } = await supabase
      .from('appointments')
      .insert([
        {
          ...citaData,
          user_id: user.id,
          status: 'scheduled'
        }
      ]);

    if (error) throw error;
  },

  // 🔹 ACTUALIZAR ESTADO
  async actualizarEstado(id, status) {

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Usuario no autenticado');

    const { error } = await supabase
      .from('appointments')
      .update({ status })
      .eq('id', id)
      .eq('user_id', user.id);

    if (error) throw error;
  },

  // 🔹 ELIMINAR CITA
  async eliminar(id) {

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Usuario no autenticado');

    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);

    if (error) throw error;
  }

};