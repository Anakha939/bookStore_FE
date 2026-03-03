import React from 'react'
import Header from './Header'

const PaymentSuccess = () => {
  return (
    <>
      <Header/>
    <div className='mx-40 my-20'>
      <div className='flex justify-center items-center flex-col'>
        <h3 className='text-3xl text-green-500 font-bold '>Congratualtions!</h3>
        <h4 className='text-2xl mt-4 font-bold'>Payment Successfull</h4>
        <img src="https://assets-v2.lottiefiles.com/a/d7eb5f3a-1174-11ee-bd72-f35624cd6e2c/HUJyyle1dw.gif" alt="success gif" className='w-sm'/>
      </div>
    </div>
    </>
  )
}

export default PaymentSuccess
