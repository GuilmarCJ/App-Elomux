import { can } from '../utils/permissions';
// TASK 3: vista detalle de un registro con fechas, contacto y observaciones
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

const fmt = (iso) => iso
  ? new Date(iso).toLocaleDateString('es-PE', { year: 'numeric', month: 'long', day: 'numeric' })
  : '—';

export default function RecordDetail({ record, onClose, onStatusChange, onDelete, role, statusLoading }) {
  if (!record) return null;
  const canChangeStatus = can(role, 'canChangeStatus');
  const canDelete = can(role, 'canDelete');
  const isActive = record.status === 'activo';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40" onClick={onClose}>
      <div
        className="bg-white rounded-xl border border-gray-200 shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-gray-100">
          <div>
            <h2 className="font-semibold text-gray-800 text-lg">{record.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-gray-400">ID #{record.id}</span>
              <Badge status={record.status} />
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors p-1 -mt-1 -mr-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Contacto */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Contacto</p>
            <div className="space-y-2">
              {[
                { label: 'Documento', value: record.document },
                { label: 'Correo', value: record.email },
                { label: 'Teléfono', value: record.phone },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-gray-500">{label}</span>
                  <span className="text-gray-800 font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fechas */}
          <div className="border-t border-gray-100 pt-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Fechas</p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Creación</span>
                <span className="text-gray-800">{fmt(record.createdAt)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Actualización</span>
                <span className="text-gray-800">{fmt(record.updatedAt)}</span>
              </div>
            </div>
          </div>

          {/* Observaciones */}
          {record.observations && (
            <div className="border-t border-gray-100 pt-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Observaciones</p>
              <p className="text-sm text-gray-600 leading-relaxed">{record.observations}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-2 p-5 border-t border-gray-100 bg-gray-50 rounded-b-xl">
          {canChangeStatus && (
            <button
              disabled={statusLoading}
              onClick={() => onStatusChange(record.id, isActive ? 'inactivo' : 'activo')}
              className="flex-1 text-sm py-2 rounded-lg border border-gray-300 hover:bg-white text-gray-700 transition-colors disabled:opacity-50"
            >
              {statusLoading ? 'Actualizando...' : isActive ? 'Desactivar' : 'Activar'}
            </button>
          )}
          {canDelete && (
            <button
              onClick={() => { onDelete(record.id); onClose(); }}
              className="px-4 py-2 text-sm rounded-lg bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 transition-colors"
            >
              Eliminar
            </button>
          )}
          <button onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg border border-gray-300 text-gray-600 hover:bg-white transition-colors">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
