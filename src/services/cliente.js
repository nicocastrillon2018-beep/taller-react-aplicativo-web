// import { supabase } from '../lib/supabase';

// const fromDbClient = (client) => ({
//   ...client,
//   nombre: client.nombre ?? client.name ?? '',
// });

// const toDbClient = (clientData) => {
//   const payload = { ...clientData };

//   if (Object.prototype.hasOwnProperty.call(payload, 'nombre')) {
//     payload.name = payload.name;
//     delete payload.name;
//   }

//   return payload;
// };

// export const clientService = {
//   // Listar todos los clientes
//   async listar() {
//     const { data, error } = await supabase
//       .from('clients')
//       .select('*')
//       .order('name', { ascending: true });
//     if (error) throw error;
//     return (data || []).map(fromDbClient);
//   },

//   // Crear un nuevo cliente
//   async crear(clientData) {
//     const payload = toDbClient(clientData);

//     const { data, error } = await supabase
//       .from('clients')
//       .insert([payload])
//       .select();
//     if (error) throw error;
//     return fromDbClient(data[0]);
//   },

//   // Actualizar un cliente existente
//   async actualizar(id, cambios) {
//     const payload = toDbClient(cambios);

//     const { data, error } = await supabase
//       .from('clients')
//       .update(payload)
//       .eq('id', id)
//       .select();
//     if (error) throw error;
//     return fromDbClient(data[0]);
//   },

//   // Eliminar un cliente (falla con FK si tiene citas)
//   async eliminar(id) {
//     const { error } = await supabase
//       .from('clients')
//       .delete()
//       .eq('id', id);
//     if (error) {
//       if (error.code === '23503') {
//         throw new Error('No se puede eliminar el cliente porque tiene citas asociadas.');
//       }
//       throw error;
//     }
//     return true;
//   },
// };


import { supabase } from '../lib/supabase';

/*
  Convierte datos de la base a formato del frontend
*/
const fromDbClient = (client) => ({
  ...client,
  nombre: client.name ?? ''
});

/*
  Convierte datos del frontend al formato de la base
*/
const toDbClient = (clientData) => {

  const payload = {
    name: clientData.name ?? clientData.nombre ?? '',
    phone: clientData.phone ?? '',
    email: clientData.email ?? ''
  };

  return payload;
};

export const clientService = {

  // Listar todos los clientes
  async listar() {

    const { data, error } = await supabase
      .from('clients')
      .select('*')
      .order('name', { ascending: true });

    if (error) throw error;

    return (data || []).map(fromDbClient);
  },

  // Crear cliente
  async crear(clientData) {

    const payload = toDbClient(clientData);

    const { data: { user } } = await supabase.auth.getUser();

    const { data, error } = await supabase
      .from('clients')
      .insert([
        {
          ...payload,
          user_id: user.id
        }
      ])
      .select();

    if (error) throw error;

    return fromDbClient(data[0]);
  },

  // Actualizar cliente
  async actualizar(id, cambios) {

    const payload = toDbClient(cambios);

    const { data, error } = await supabase
      .from('clients')
      .update(payload)
      .eq('id', id)
      .select();

    if (error) throw error;

    return fromDbClient(data[0]);
  },

  // Eliminar cliente
  async eliminar(id) {

    const { error } = await supabase
      .from('clients')
      .delete()
      .eq('id', id);

    if (error) {

      if (error.code === '23503') {
        throw new Error(
          'No se puede eliminar el cliente porque tiene citas asociadas.'
        );
      }

      throw error;
    }

    return true;
  },
};