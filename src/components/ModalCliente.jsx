// import React, { useState, useEffect } from 'react';
// import { toast } from 'react-hot-toast';
// import { clientService } from '../services/cliente';

// const ModalCliente = ({ isOpen, onClose, onSave, cliente }) => {
//   const [formData, setFormData] = useState({ nombre: '', telefono: '', email: '' });
//   const [loading, setLoading] = useState(false);

//   // Pre-llenar con datos existentes al editar
//   useEffect(() => {
//     if (cliente) {
//       setFormData({
//         name: clients.name || '',
//         phone: clients.phone || '',
//         email: clients.email || '',
//       });
//     } else {
//       setFormData({ name: '', phone: '', email: '' });
//     }
//   }, [cliente, isOpen]);

//   if (!isOpen) return null;

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!formData.name || !formData.phone) {
//       return toast.error('Por favor llena los campos requeridos (nombre y teléfono)');
//     }
//     try {
//       setLoading(true);
//       if (cliente) {
//         await clientService.actualizar(cliente.id, formData);
//         toast.success('Cliente actualizado correctamente');
//       } else {
//         await clientService.crear(formData);
//         toast.success('Cliente registrado correctamente');
//       }
//       setFormData({ name: '', phone: '', email: '' });
//       if (onSave) onSave();
//       onClose();
//     } catch (error) {
//       toast.error('Error: ' + error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//       <div className="bg-white p-8 rounded-lg shadow-xl w-96">
//         <h2 className="text-xl font-bold mb-4">
//           {cliente ? 'Editar Paciente' : 'Registrar Nuevo Paciente'}
//         </h2>
//         <form onSubmit={handleSubmit}>
//           <div className="mb-4">
//             <label className="block text-gray-700 text-sm font-bold mb-2">Nombre completo *</label>
//             <input
//               type="text"
//               className="w-full p-2 border rounded"
//               value={formData.name}
//               onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//             />
//           </div>
//           <div className="mb-4">
//             <label className="block text-gray-700 text-sm font-bold mb-2">Teléfono *</label>
//             <input
//               type="text"
//               className="w-full p-2 border rounded"
//               value={formData.phone}
//               onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//             />
//           </div>
//           <div className="mb-6">
//             <label className="block text-gray-700 text-sm font-bold mb-2">Email (Opcional)</label>
//             <input
//               type="email"
//               className="w-full p-2 border rounded"
//               value={formData.email}
//               onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//             />
//           </div>
//           <div className="flex justify-end gap-2">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-4 py-2 text-gray-500 hover:text-gray-700"
//             >
//               Cancelar
//             </button>
//             <button
//               type="submit"
//               disabled={loading}
//               className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
//             >
//               {loading ? 'Guardando...' : 'Guardar Paciente'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ModalCliente;


import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { clientService } from '../services/cliente';

const ModalCliente = ({ isOpen, onClose, onSave, cliente }) => {

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {

    if (cliente) {
      setFormData({
        name: cliente.name || cliente.nombre || '',
        phone: cliente.phone || '',
        email: cliente.email || ''
      });
    } else {
      setFormData({
        name: '',
        phone: '',
        email: ''
      });
    }

  }, [cliente, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone) {
      return toast.error('Por favor llena los campos requeridos (nombre y teléfono)');
    }

    try {

      setLoading(true);

      if (cliente) {
        await clientService.actualizar(cliente.id, formData);
        toast.success('Cliente actualizado correctamente');
      } else {
        await clientService.crear(formData);
        toast.success('Cliente registrado correctamente');
      }

      setFormData({
        name: '',
        phone: '',
        email: ''
      });

      if (onSave) onSave();

      onClose();

    } catch (error) {

      toast.error('Error: ' + error.message);

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">

      <div className="bg-white p-8 rounded-lg shadow-xl w-96">

        <h2 className="text-xl font-bold mb-4">
          {cliente ? 'Editar Paciente' : 'Registrar Nuevo Paciente'}
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Nombre completo *
            </label>

            <input
              type="text"
              className="w-full p-2 border rounded"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Teléfono *
            </label>

            <input
              type="text"
              className="w-full p-2 border rounded"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Email (Opcional)
            </label>

            <input
              type="email"
              className="w-full p-2 border rounded"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <div className="flex justify-end gap-2">

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-500 hover:text-gray-700"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Guardando...' : 'Guardar Paciente'}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default ModalCliente;