export default function Dashboard() {
    
  return (
         <div className='p-6'>
      <h1 className='text-2xl font-bold mb-4'>Dashboard</h1>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        <div className='bg-white p-4 rounded shadow'>Users: 1200</div>
        <div className='bg-white p-4 rounded shadow'>Sales: $54k</div>
        <div className='bg-white p-4 rounded shadow'>Traffic: 34k</div>
      </div>
    </div>
    )
}