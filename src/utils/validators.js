// TASK 1: form validation helpers
export const validators = {
  required: (v) => (!v || !String(v).trim()) ? 'Campo obligatorio' : null,
  email: (v) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Formato de correo inválido' : null,
  minLength: (min) => (v) => String(v).trim().length < min ? `Mínimo ${min} caracteres` : null,
  maxLength: (max) => (v) => String(v).trim().length > max ? `Máximo ${max} caracteres` : null,
  numeric: (v) => !/^\d+$/.test(v) ? 'Solo se permiten números' : null,
  phone: (v) => !/^\d{9,15}$/.test(v) ? 'Teléfono inválido (9-15 dígitos)' : null,
  document: (v) => !/^\d{8,12}$/.test(v) ? 'Documento inválido (8-12 dígitos)' : null,
};

export const validate = (value, rules) => {
  for (const rule of rules) {
    const error = rule(value);
    if (error) return error;
  }
  return null;
};

export const validateForm = (data, schema) => {
  const errors = {};
  for (const [field, rules] of Object.entries(schema)) {
    const error = validate(data[field], rules);
    if (error) errors[field] = error;
  }
  return errors;
};
