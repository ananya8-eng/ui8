// Types reused across multiple features — import from here, never duplicate.

export type UserRole = 'sales_rep' | 'sales_manager';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  teamId?: string;
}

export interface RoleContextValue {
  session: UserSession;
  role: UserRole;
  isManager: boolean;
  isRep: boolean;
}
