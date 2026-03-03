import React, { useEffect, useState } from 'react'
import AdminHeader from '../Component/AdminHeader'
import AdimSidebar from '../Component/AdimSidebar'
import { getAllBooks, getAllUsers } from '../../Services/AllApi'

const AdminBooks = () => {
  const [showBooks,setShowBooks] = useState(true)
  const [showUsers,setShowUsers] = useState(false)
  const [bookData,setBookData] = useState([])
  const [userData,setUserData] = useState([])
  console.log(userData)
  useEffect(()=>{
    getBook()
    getUser()
  },[])
  const getBook=async()=>{
    try {
      let apiResponse = await getAllBooks("")
    if(apiResponse.status==200){
      setBookData(apiResponse.data)
    }else{
       toast.error(apiResponse.response.data.message);
    }
    } catch (error) {
      console.log(error);
      toast.error("something went wrong while getting data admin");
    }
  }

  const getUser=async()=>{
    try {
      let apiResponse = await getAllUsers("")
    if(apiResponse.status==200){
      setUserData(apiResponse.data)
    }else{
       toast.error(apiResponse.response.data.message);
    }
    } catch (error) {
      console.log(error);
      toast.error("something went wrong while getting data admin");
    }
  }


  
  return (
    <>
    <AdminHeader/>
    <div className='grid grid-cols-[1fr_3fr]'>
      <AdimSidebar/>
      <div>
        <div className='flex justify-center gap-2 mt-11'>
          <button onClick={()=>{
            setShowBooks(true)
            setShowUsers(false)
          }} className='bg-red-500 p-3 rounded'>Books</button>
          <button onClick={()=>{
            setShowBooks(false)
            setShowUsers(true)
          }}  className='bg-red-500 p-3 rounded'>Users</button>
        </div>
         {
        showBooks && <div>{bookData.length > 0 ? (
        <div className="grid grid-cols-4 m-3">
          {bookData.map((eachBook, index) => (
            <div key={index} className=" w-55 border shadow-ms-2 p-3 m-3 ms-20">
              <div>
                <img src={eachBook?.imgURL} alt="" />
              </div>
              <div className="text-center">
                <h3>{eachBook?.title}</h3>
                <h3>{eachBook?.abstract}</h3>
                <h3>{eachBook?.price}</h3>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <h1>No data added</h1>
      )}</div>

      }
      {
        showUsers && <div>{userData.length > 0 ? (
        <div className="grid grid-cols-4 m-3">
          {userData.map((eachBook, index) => (
            <div key={index} className=" w-55 border shadow-ms-2 p-3 m-3 ms-20">
              <div>
                <img src={eachBook?.proPic} alt="" />
              </div>
              <div className="text-center">
                <h3>{eachBook?.userName}</h3>
                <h3>{eachBook?.email}</h3>
                <h3>{eachBook?.bio}</h3>
                <h3>{eachBook?.userType}</h3>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <h1>No data added</h1>
      )}
      </div>
      }
      </div>
     
    </div>
    
    </>
  )
}

export default AdminBooks
