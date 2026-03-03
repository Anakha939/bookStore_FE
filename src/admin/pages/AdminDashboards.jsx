import React, { useEffect, useState } from 'react'
import AdminHeader from '../Component/AdminHeader'
import AdimSidebar from '../Component/AdimSidebar'
import { getAllBooks, getAllUsers } from '../../Services/AllApi'

const AdminDashboards = () => {

  const [bookData,setBookData] = useState([])
  const [userData,setUserData] = useState([])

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
      <AdminHeader />
      <div className='grid grid-cols-[1fr_3fr]'>
        <AdimSidebar/>
        <div className='flex justify-evenly mt-10'>
            <div className='border-2 w-50 h-45'>
          <div className='text-center mt-5'>
            total user count
            <div className='mt-5 font-bold text-2xl'>
              {
                userData.length
              }
            </div>
          </div>
        </div>
        <div className='border-2 w-50 h-45'>
          <div className='text-center mt-5'>
            total book count
            <div className='mt-5 font-bold text-2xl'>
              {
                bookData.length
              }
            </div>
          </div>
        </div>
        <div className='border-2 w-50 h-45'>
          <div className='text-center mt-5'>
            total job listed
          </div>
        </div>
        </div>
        
      </div>
    </>
  )
}

export default AdminDashboards
