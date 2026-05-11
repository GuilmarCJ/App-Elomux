// Mock de usuarios para autenticación
export const mockUsers = [
  { id: 1, email: 'admin@empresa.com', password: '123456', name: 'Admin Principal', role: 'admin' },
  { id: 2, email: 'editor@empresa.com', password: '123456', name: 'Editor López', role: 'editor' },
  { id: 3, email: 'viewer@empresa.com', password: '123456', name: 'Visor García', role: 'viewer' },
];

// Mock de registros para la tabla y detalles
export const mockRecords = [
  {
    id: 1, name: 'María Fernanda Torres', document: '12345678', email: 'maria@correo.com',
    phone: '987654321', status: 'activo', createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-03-20T14:00:00Z', observations: 'Cliente frecuente, requiere atención prioritaria.'
  },
  {
    id: 2, name: 'Carlos Mendoza Ríos', document: '87654321', email: 'carlos@correo.com',
    phone: '912345678', status: 'pendiente', createdAt: '2024-02-01T09:00:00Z',
    updatedAt: '2024-02-01T09:00:00Z', observations: 'Pendiente verificación de documentos.'
  },
  {
    id: 3, name: 'Lucía Vargas Palma', document: '11223344', email: 'lucia@correo.com',
    phone: '956789012', status: 'inactivo', createdAt: '2023-11-10T16:45:00Z',
    updatedAt: '2024-01-05T08:30:00Z', observations: 'Contrato vencido. No renovó.'
  },
  {
    id: 4, name: 'Andrés Paredes Soto', document: '44332211', email: 'andres@correo.com',
    phone: '945678901', status: 'activo', createdAt: '2024-03-01T11:00:00Z',
    updatedAt: '2024-03-15T10:00:00Z', observations: 'Nuevo registro. Todo en orden.'
  },
  {
    id: 5, name: 'Sofía Ramírez Cruz', document: '55667788', email: 'sofia@correo.com',
    phone: '934567890', status: 'pendiente', createdAt: '2024-03-10T13:15:00Z',
    updatedAt: '2024-03-10T13:15:00Z', observations: 'Esperando aprobación del área legal.'
  },
  {
    id: 6, name: 'Diego Herrera Mora', document: '99887766', email: 'diego@correo.com',
    phone: '923456789', status: 'activo', createdAt: '2024-01-20T08:00:00Z',
    updatedAt: '2024-04-01T09:00:00Z', observations: 'Excelente historial de pagos.'
  },
];
