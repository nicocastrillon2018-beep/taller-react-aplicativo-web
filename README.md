Esto es una plicación web desarrollada para la gestión de tipo consultorio, donde es posible administrar clientes, servicios y citas de forma segura, organizada y en tiempo real

🚀 Tecnologías utilizadas:

React (Vite)

Tailwind CSS

Supabase (Auth + PostgreSQL + RLS + Realtime)

React Router

React Hot Toast

🎯 Descripción del proyecto:

Este sistema permite simular el funcionamiento real de un consultorio:

Registrar pacientes

Definir servicios (consultas, tratamientos, etc.)

Agendar citas

Gestionar el estado de cada cita

Todo esto con autenticación de usuarios y seguridad a nivel de base de datos.

🔐 Autenticación:

El sistema cuenta con:

Registro de usuarios

Inicio de sesión

Cierre de sesión

Protección de rutas (no se puede acceder al dashboard sin login)

📋 Funcionalidades:
👤 Clientes:

Crear, editar, listar y eliminar pacientes

Validación de datos básicos

Confirmación moderna para eliminar

🛠️ Servicios:

Crear y listar servicios

Activar / desactivar servicios (optimistic update)

Eliminar servicios con validación

📅 Citas:

Crear citas asociadas a cliente y servicio

Cambiar estado (Agendada, Completada, Cancelada)

Eliminar citas con confirmación

Visualización clara de fecha y detalles

⚙️ Reglas de negocio:

No se puede crear una cita sin cliente y servicio

No se puede eliminar un cliente si tiene citas

No se puede eliminar un servicio si tiene citas

Validaciones de formularios obligatorios

🔒 Seguridad (RLS):

Se implementa Row Level Security en todas las tablas:

Cada registro tiene user_id

Cada usuario solo puede ver y modificar sus datos

Policies para SELECT, INSERT, UPDATE y DELETE

⚡ Realtime:

Los cambios en citas se actualizan automáticamente sin recargar la página, usando Supabase Realtime.

🔄 Optimistic Update:

Se implementa en:

Cambio de estado de servicios

Cambio de estado de citas

Si ocurre un error, los cambios se revierten automáticamente.

🎨 Experiencia de usuario:

Estados de carga (loading)

Estados vacíos (empty)

Manejo de errores

Notificaciones con toast

Confirmaciones sin alert()

🧪 Prueba manual:

Registrarse

Iniciar sesión

Crear un cliente

Crear un servicio

Agendar una cita

Cambiar estado de la cita

Intentar eliminar cliente con citas (debe fallar)

Cerrar sesión

⚙️ Instalación
npm install
npm run dev
🔑 Variables de entorno
VITE_SUPABASE_URL=tu_url
VITE_SUPABASE_ANON_KEY=tu_key
👨‍💻 Autor:

Nicolás Stiven Castrillón López

a la hora de registrarse se hara una prueba de que inicie secion despues se puede salir y iniciar la secion con estos correos:

1.medico
correro:manoloflorez@gmail.com/que el sera el doctor 
contraseña:cardona

2.enfermero
correo:eduardovargas@gmail.com
contraseña:motita


