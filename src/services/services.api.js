import { supabase } from '../lib/supabase';

const getUserOrThrow = async () => {
  const { data, error } = await supabase.auth.getUser();

  if (error || !data?.user) {
    throw new Error('Usuario no autenticado');
  }

  return data.user;
};

export const servicesApi = {

  // 🔹 LISTAR
  async listar() {
    const user = await getUserOrThrow();

    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('user_id', user.id)
      .order('name', { ascending: true });

    if (error) throw error;

    return data;
  },

  // 🔹 CREAR
  async crear(serviceData) {
    const user = await getUserOrThrow();

    const payload = {
      name: serviceData.name,
      duration_minutes: Number(serviceData.duration_minutes), // 🔥 CORRECTO
      price_cents: Number(serviceData.price_cents),           // 🔥 CORRECTO
      is_active: true,
      description: serviceData.description || '',
      user_id: user.id
    };

    const { data, error } = await supabase
      .from('services')
      .insert([payload])
      .select();

    if (error) throw error;

    return data[0];
  },

  // 🔹 ACTUALIZAR
  async actualizar(id, cambios) {
    const user = await getUserOrThrow();

    const payload = {
      ...cambios,
      duration_minutes: Number(cambios.duration_minutes),
      price_cents: Number(cambios.price_cents)
    };

    const { data, error } = await supabase
      .from('services')
      .update(payload)
      .eq('id', id)
      .eq('user_id', user.id)
      .select();

    if (error) throw error;

    return data[0];
  },

  // 🔹 ELIMINAR
  async eliminar(id) {
    const user = await getUserOrThrow();

    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);

    if (error) {
      if (error.code === '23503') {
        throw new Error('No se puede eliminar el servicio porque tiene citas asociadas.');
      }
      throw error;
    }

    return true;
  }
};