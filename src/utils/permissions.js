// TASK 10: centralizar permisos por rol y función de verificación
const PERMISSIONS = {
  admin:  { canCreate: true,  canEdit: true,  canDelete: true,  canChangeStatus: true,  canViewDetails: true },
  editor: { canCreate: true,  canEdit: true,  canDelete: false, canChangeStatus: true,  canViewDetails: true },
  viewer: { canCreate: false, canEdit: false, canDelete: false, canChangeStatus: false, canViewDetails: true },
};

export const getPermissions = (role) => PERMISSIONS[role] || PERMISSIONS.viewer;

export const can = (role, action) => {
  const perms = getPermissions(role);
  return !!perms[action];
};
