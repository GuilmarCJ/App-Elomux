import { useState, useMemo } from 'react';
import { can } from '../utils/permissions';
// TASK 2: tabla de registros con búsqueda por nombre/documento y filtro por estado
const Badge = ({ status }) => {
  const styles = {
    activo:    'bg-green-100 text-green-700',
    pendiente: 'bg-yellow-100 text-yellow-700',
    inactivo:  'bg-gray-100 text-gray-500',
  };
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium capitalize ${styles[status] || styles.inactivo}`}>
      {status}
    </span>
  );
};

export default function RecordsTable({ records, onRowClick, onStatusChange, role, statusLoading }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos');

  const filtered = useMemo(() => records.filter(r => {
    const q = search.toLowerCase();
    const matchSearch = !q || r.name.toLowerCase().includes(q) || r.document.includes(q);
    const matchStatus = statusFilter === 'todos' || r.status === statusFilter;
    return matchSearch && matchStatus;
  }), [records, search, statusFilter]);

  const canChangeStatus = can(role, 'canChangeStatus');
  const canViewDetails  = can(role, 'canViewDetails');

  return (
    <div className="space-y-3">
      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Buscar por nombre o documento..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 sm:w-36"
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
        >
          <option value="todos">Todos</option>
          <option value="activo">Activo</option>
          <option value="pendiente">Pendiente</option>
          <option value="inactivo">Inactivo</option>
        </select>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Nombre</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden md:table-cell">Documento</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden sm:table-cell">Correo</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Estado</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-12 text-gray-400 text-sm">
                  No se encontraron registros
                </td>
              </tr>
            ) : filtered.map(r => (
              <tr
                key={r.id}
                onClick={() => canViewDetails && onRowClick(r)}
                className={`hover:bg-gray-50 transition-colors ${canViewDetails ? 'cursor-pointer' : ''}`}
              >
                <td className="px-4 py-3 font-medium text-gray-800">{r.name}</td>
                <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{r.document}</td>
                <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{r.email}</td>
                <td className="px-4 py-3"><Badge status={r.status} /></td>
                <td className="px-4 py-3 text-right" onClick={e => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-2">
                    {canChangeStatus && (
                      <button
                        disabled={statusLoading === r.id}
                        onClick={() => onStatusChange(r.id, r.status === 'activo' ? 'inactivo' : 'activo')}
                        className="text-xs px-2.5 py-1 border border-gray-300 rounded-md hover:bg-gray-100 text-gray-600 transition-colors disabled:opacity-40"
                      >
                        {statusLoading === r.id ? '...' : r.status === 'activo' ? 'Desactivar' : 'Activar'}
                      </button>
                    )}
                    {canViewDetails && (
                      <button
                        onClick={() => onRowClick(r)}
                        className="text-xs px-2.5 py-1 bg-blue-50 border border-blue-200 rounded-md text-blue-600 hover:bg-blue-100 transition-colors"
                      >
                        Ver
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="px-4 py-2 border-t border-gray-100 bg-gray-50 text-xs text-gray-400">
          {filtered.length} de {records.length} registros
        </div>
      </div>
    </div>
  );
}
