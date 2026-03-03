import React from 'react'

const AdminHeader = () => {
  return (
    <>
        <div className="flex justify-between items-center me-4">
            <img
          className="w-25"
          src="https://i.pinimg.com/474x/18/18/88/18188820e5da19a3908aeb18af5246b5.jpg"
          alt=""
        />
        <h1 className="text-3xl">Welcome Admin</h1>
        <button className='p-3 border-2 rounded'>Logout</button>
        </div>
    </>
  )
}

export default AdminHeader
