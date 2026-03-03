import React from 'react'
import Header from './Header'

const PaymentFailure = () => {
  return (
    <>
    <Header/>
    <div className='mx-40 my-20'>
      <div className='flex justify-center items-center flex-col'>
        <h3 className='text-3xl  font-bold '>Sorry, Something Went wrong !</h3>
        <h4 className='text-2xl text-red-500 mt-4 font-bold'>Payment Failed</h4>
        <img src="https://cdn.dribbble.com/userupload/22223082/file/original-a9d418cd241698b277044219b7471004.gif" alt="Failure gif" className='w-sm'/>
      </div>
    </div>
    </>
  )
}

export default PaymentFailure
