import RoleGuard from "../components/RoleGuard";
import { ROLES } from "../utils/roles";
export default function Users(){
  return (
    <RoleGuard allowedRoles={[ROLES.ADMIN,ROLES.MANAGER]}>
      <div className='p-6'><h1 className='text-2xl font-bold mb-4'>User Management</h1>
        <div className='bg-white p-4 rounded shadow'>User list coming soon...</div>
      </div>
    </RoleGuard>
  );
}
