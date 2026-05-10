import axios from 'axios';
import { mockRecords } from '../mocks/data';

const delay = (ms) => new Promise(res => setTimeout(res, ms));

// In-memory store for mock mutations
let localRecords = [...mockRecords];

// TASK 8: service layer that switches between local and real API
const USE_LOCAL = import.meta.env.VITE_USE_LOCAL_DATA !== 'false';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api.ejemplo.com',
  timeout: 5000,
});

// MOCK 

// TASK 5: getRecords() consuming mock data simulating /api/records
const getRecordsMock = async () => {
  await delay(700);
  if (Math.random() < 0.05) throw new Error('Error simulado de red');
  return [...localRecords];
};

// TASK 6: createRecord(data) simulating POST /api/records with duplicate validation
const createRecordMock = async (data) => {
  await delay(600);
  const duplicate = localRecords.find(
    r => r.email === data.email || r.document === data.document
  );
  if (duplicate) {
    const field = duplicate.email === data.email ? 'correo' : 'documento';
    const err = { response: { data: { message: `Ya existe un registro con ese ${field}` }, status: 409 } };
    throw err;
  }
  const newRecord = {
    ...data,
    id: Date.now(),
    status: data.status || 'pendiente',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    observations: data.observations || '',
  };
  localRecords = [...localRecords, newRecord];
  return newRecord;
};

// TASK 7: update status simulating PUT /api/records/:id/status
const updateStatusMock = async (id, status) => {
  await delay(400);
  const idx = localRecords.findIndex(r => r.id === id);
  if (idx === -1) throw { response: { data: { message: 'Registro no encontrado' }, status: 404 } };
  localRecords = localRecords.map(r =>
    r.id === id ? { ...r, status, updatedAt: new Date().toISOString() } : r
  );
  return localRecords.find(r => r.id === id);
};

const deleteRecordMock = async (id) => {
  await delay(400);
  localRecords = localRecords.filter(r => r.id !== id);
  return { success: true };
};

// REAL API IMPLEMENTATIONS 
const getRecordsReal = async () => {
  const { data } = await apiClient.get('/api/records');
  return data;
};
const createRecordReal = async (record) => {
  const { data } = await apiClient.post('/api/records', record);
  return data;
};
const updateStatusReal = async (id, status) => {
  const { data } = await apiClient.put(`/api/records/${id}/status`, { status });
  return data;
};
const deleteRecordReal = async (id) => {
  const { data } = await apiClient.delete(`/api/records/${id}`);
  return data;
};

// TASK 8: exported api/ layer switching on VITE_USE_LOCAL_DATA
export const recordsService = {
  getRecords: USE_LOCAL ? getRecordsMock : getRecordsReal,
  createRecord: USE_LOCAL ? createRecordMock : createRecordReal,
  updateStatus: USE_LOCAL ? updateStatusMock : updateStatusReal,
  deleteRecord: USE_LOCAL ? deleteRecordMock : deleteRecordReal,
};
