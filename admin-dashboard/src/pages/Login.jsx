import { useAuth } from "../context/AuthContext";
import { ROLES } from "../utils/roles";

export default function Login(){
  const {login}=useAuth();
  return (
    <div className='flex items-center justify-center h-screen bg-gray-100'>
      <div className='p-6 bg-white rounded shadow w-80'>
        <h2 className='text-lg font-semibold mb-4'>Login as:</h2>
        {Object.values(ROLES).map(r=>(
          <button key={r} onClick={()=>login(r)} className='w-full p-2 my-2 bg-blue-500 text-white rounded'>
            {r.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
