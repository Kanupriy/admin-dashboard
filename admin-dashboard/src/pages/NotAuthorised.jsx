export default function NotAuthorized(){
  return (
    <div className='flex flex-col items-center justify-center h-screen'>
      <h1 className='text-3xl text-red-600 mb-2'>403</h1>
      <p>You are not authorized to view this page.</p>
    </div>
  );
}