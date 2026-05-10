import { useState, useEffect, useCallback } from 'react';
import { recordsService } from '../api/recordsService';
import { useAuth } from '../context/AuthContext';
import { can } from '../utils/permissions';
import RecordsTable from '../components/RecordsTable';
import RecordDetail from '../components/RecordDetail';
import RecordForm from '../components/RecordForm';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const role = user?.role || 'viewer';

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState(null);
  const [statusLoading, setStatusLoading] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRecords(await recordsService.getRecords());
    } catch (e) {
      setError(e?.message || 'No se pudieron cargar los registros');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadRecords(); }, [loadRecords]);

  const handleCreate = async (data) => {
    setFormLoading(true);
    setFormError(null);
    try {
      const rec = await recordsService.createRecord(data);
      setRecords(p => [...p, rec]);
      setShowForm(false);
      showToast('Registro creado correctamente');
    } catch (e) {
      setFormError(e?.response?.data?.message || 'Error al guardar');
    } finally {
      setFormLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    setStatusLoading(id);
    try {
      const updated = await recordsService.updateStatus(id, newStatus);
      setRecords(p => p.map(r => r.id === id ? updated : r));
      if (selected?.id === id) setSelected(updated);
      showToast(`Estado actualizado a "${newStatus}"`);
    } catch {
      showToast('Error al cambiar estado', 'error');
    } finally {
      setStatusLoading(null);
    }
  };

  const handleDelete = async (id) => {
    await recordsService.deleteRecord(id);
    setRecords(p => p.filter(r => r.id !== id));
    showToast('Registro eliminado');
  };

  const total    = records.length;
  const activos  = records.filter(r => r.status === 'activo').length;
  const pendientes = records.filter(r => r.status === 'pendiente').length;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="font-semibold text-gray-800 text-sm">Registros</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-700">{user?.name}</p>
              <p className="text-xs text-gray-400 capitalize">{role}</p>
            </div>
            <button
              onClick={() => logout()}
              className="text-sm text-gray-500 hover:text-gray-800 border border-gray-200 hover:border-gray-300 px-3 py-1.5 rounded-lg transition-colors"
            >
              Salir
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-5">

        {/* Stats simples */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Total', value: total, color: 'text-gray-800' },
            { label: 'Activos', value: activos, color: 'text-green-600' },
            { label: 'Pendientes', value: pendientes, color: 'text-yellow-600' },
          ].map(s => (
            <div key={s.label} className="bg-white border border-gray-200 rounded-xl px-4 py-3">
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className={`text-2xl font-bold mt-0.5 ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-gray-800">Lista de registros</h2>
          <div className="flex gap-2">
            <button onClick={loadRecords} className="text-sm text-gray-500 hover:text-gray-700 px-3 py-1.5 border border-gray-200 hover:border-gray-300 rounded-lg transition-colors">
              Recargar
            </button>
            {can(role, 'canCreate') && (
              <button
                onClick={() => { setShowForm(true); setFormError(null); }}
                className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg transition-colors font-medium"
              >
                + Nuevo
              </button>
            )}
          </div>
        </div>

        {/* Estados: loading / error / tabla */}
        {loading ? (
          <div className="bg-white border border-gray-200 rounded-xl py-16 text-center">
            <p className="text-gray-400 text-sm">Cargando registros...</p>
          </div>
        ) : error ? (
          <div className="bg-white border border-red-200 rounded-xl py-12 text-center space-y-3">
            <p className="text-red-500 text-sm">{error}</p>
            <button onClick={loadRecords} className="text-sm text-blue-600 underline">Reintentar</button>
          </div>
        ) : (
          <RecordsTable
            records={records}
            onRowClick={setSelected}
            onStatusChange={handleStatusChange}
            role={role}
            statusLoading={statusLoading}
          />
        )}
      </main>

      {/* Modal: formulario */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-xl border border-gray-200 shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="font-semibold text-gray-800">Nuevo registro</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-5">
              {formError && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-4">{formError}</p>
              )}
              <RecordForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} loading={formLoading} />
            </div>
          </div>
        </div>
      )}

      {/* Modal: detalle */}
      {selected && (
        <RecordDetail
          record={selected}
          onClose={() => setSelected(null)}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
          role={role}
          statusLoading={statusLoading === selected.id}
        />
      )}

      {/* Toast */}
      {toast && (
        <div className={`fixed bottom-5 right-5 z-50 text-sm px-4 py-2.5 rounded-lg shadow-lg font-medium
          ${toast.type === 'error' ? 'bg-red-600 text-white' : 'bg-gray-800 text-white'}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}
