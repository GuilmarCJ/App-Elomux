import { useState } from 'react';
import { validateForm, validators } from '../utils/validators';

const schema = {
  name:     [validators.required, validators.minLength(3)],
  document: [validators.required, validators.document],
  email:    [validators.required, validators.email],
  phone:    [validators.required, validators.phone],
  status:   [validators.required],
};

function Field({ name, label, type = 'text', placeholder, value, error, touched, onChange, onBlur }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} <span className="text-red-500">*</span>
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(name, e.target.value)}
        onBlur={() => onBlur(name)}
        className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors
          ${error && touched ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
      />
      {error && touched && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

export default function RecordForm({ onSubmit, onCancel, loading }) {
  const [form, setForm] = useState({ name: '', document: '', email: '', phone: '', status: 'pendiente', observations: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (field, value) => {
    setForm(p => ({ ...p, [field]: value }));
    if (touched[field]) {
      const e = validateForm({ ...form, [field]: value }, schema);
      setErrors(p => ({ ...p, [field]: e[field] || null }));
    }
  };

  const handleBlur = (field) => {
    setTouched(p => ({ ...p, [field]: true }));
    const e = validateForm(form, schema);
    setErrors(p => ({ ...p, [field]: e[field] || null }));
  };

  const submit = (e) => {
    e.preventDefault();
    const all = Object.keys(schema).reduce((a, k) => ({ ...a, [k]: true }), {});
    setTouched(all);
    const e2 = validateForm(form, schema);
    setErrors(e2);
    if (Object.keys(e2).length === 0) onSubmit(form);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field name="name" label="Nombre completo" placeholder="Juan Pérez"
          value={form.name} error={errors.name} touched={touched.name} onChange={handleChange} onBlur={handleBlur} />
        <Field name="document" label="Documento" placeholder="12345678"
          value={form.document} error={errors.document} touched={touched.document} onChange={handleChange} onBlur={handleBlur} />
        <Field name="email" label="Correo" type="email" placeholder="juan@correo.com"
          value={form.email} error={errors.email} touched={touched.email} onChange={handleChange} onBlur={handleBlur} />
        <Field name="phone" label="Teléfono" placeholder="987654321"
          value={form.phone} error={errors.phone} touched={touched.phone} onChange={handleChange} onBlur={handleBlur} />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Estado <span className="text-red-500">*</span>
        </label>
        <select
          value={form.status}
          onChange={e => handleChange('status', e.target.value)}
          onBlur={() => handleBlur('status')}
          className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
            ${errors.status && touched.status ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
        >
          <option value="">Seleccionar estado...</option>
          <option value="activo">Activo</option>
          <option value="pendiente">Pendiente</option>
          <option value="inactivo">Inactivo</option>
        </select>
        {errors.status && touched.status && <p className="text-xs text-red-500 mt-1">{errors.status}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Observaciones</label>
        <textarea
          rows={3}
          placeholder="Notas adicionales..."
          value={form.observations}
          onChange={e => handleChange('observations', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
      </div>

      <div className="flex gap-2 pt-1">
        <button type="submit" disabled={loading}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 rounded-lg transition-colors disabled:opacity-50">
          {loading ? 'Guardando...' : 'Guardar Registro'}
        </button>
        <button type="button" onClick={onCancel}
          className="px-4 py-2 border border-gray-300 text-gray-600 hover:bg-gray-50 text-sm rounded-lg transition-colors">
          Cancelar
        </button>
      </div>
    </form>
  );
}
