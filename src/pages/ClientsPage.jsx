import React, { useState } from 'react';
import { useClientes } from '../hooks/useClientes';
import ModalCliente from '../components/ModalCliente';
import { toast } from 'react-hot-toast';

const ClientsPage = () => {

  const { clientes, loading, error, eliminarCliente, cargarClientes } = useClientes();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);

  const abrirCrear = () => {
    setClienteSeleccionado(null);
    setIsModalOpen(true);
  };

  const abrirEditar = (cliente) => {
    setClienteSeleccionado(cliente);
    setIsModalOpen(true);
  };

  const cerrarModal = () => {
    setIsModalOpen(false);
    setClienteSeleccionado(null);
  };

  // 🔥 FUNCIÓN NUEVA (SIN ALERT)
  const handleDeleteCliente = (cliente) => {
    toast((t) => (
      <div className="flex flex-col gap-2">
        <span>¿Eliminar a {cliente.nombre}?</span>

        <div className="flex gap-2 justify-end">
          <button
            onClick={async () => {
              try {
                await eliminarCliente(cliente.id);
                toast.success('Cliente eliminado');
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

  // Pantalla de carga
  if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="p-6">

      {/* cabecera */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Directorio de Clientes
        </h1>

        <button
          onClick={abrirCrear}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow-lg transition duration-200"
        >
          + Nuevo Paciente
        </button>
      </div>

      {/* mensaje de error */}
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4">
          <p>{error}</p>
        </div>
      )}

      {/* tabla de clientes */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full leading-normal">

          <thead>
            <tr className="bg-gray-100 text-gray-600 uppercase text-xs font-semibold">
              <th className="px-5 py-3 text-left">Nombre</th>
              <th className="px-5 py-3 text-left">Teléfono</th>
              <th className="px-5 py-3 text-left">Email</th>
              <th className="px-5 py-3 text-center">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {clientes.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-5 py-5 text-center text-gray-500">
                  No hay pacientes registrados.
                </td>
              </tr>
            ) : (
              clientes.map((cliente) => (
                <tr key={cliente.id} className="border-b border-gray-200 hover:bg-gray-50">

                  <td className="px-5 py-5 text-sm font-medium text-gray-900">
                    {cliente.nombre}
                  </td>

                  <td className="px-5 py-5 text-sm text-gray-600">
                    {cliente.telefono}
                  </td>

                  <td className="px-5 py-5 text-sm text-gray-600">
                    {cliente.email || 'Sin correo'}
                  </td>

                  <td className="px-5 py-5 text-sm text-center">
                    <div className="flex justify-center gap-3">

                      <button
                        onClick={() => abrirEditar(cliente)}
                        className="text-blue-600 hover:text-blue-900 font-semibold"
                      >
                        Editar
                      </button>

                      {/* 🔥 BOTÓN CORREGIDO */}
                      <button
                        onClick={() => handleDeleteCliente(cliente)}
                        className="text-red-600 hover:text-red-900 font-semibold"
                      >
                        Eliminar
                      </button>

                    </div>
                  </td>

                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>

      {/* modal */}
      <ModalCliente
        isOpen={isModalOpen}
        onClose={cerrarModal}
        onSave={cargarClientes}
        cliente={clienteSeleccionado}
      />

    </div>
  );
};

export default ClientsPage;