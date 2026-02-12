interface EmployeeCardProps { 
    name: string;
    address: string;
    bio: string;
}

function EmployeeCard({name, address, bio}: EmployeeCardProps) {
  return (
    <div className='bg-black/90 rounded shadow m-4 p-4 text-white text-center flex justify-center flex-col items-center'>
      <div className='rounded-full w-15 h-15 border border-gray-400 '></div>
      <div>
        <h1>{name}</h1>
        <p>{address}</p>
        <p>{bio}</p>
      </div>
    </div>
  )
}

export default EmployeeCard
