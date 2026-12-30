import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';
export const IS_ADMIN_KEY = 'isAdmin';

export const IsAdmin = () => SetMetadata(IS_ADMIN_KEY, true);

export const RequireRole = (role: string) => SetMetadata(ROLES_KEY, role);
