import React from 'react'
import Layout from '../component/Layout'

function Not_found() {
  return (
    <Layout>
        <div className='h-[75vh] w-full bg-gray-100 flex justify-center items-center'>
       <h1 className='text-3xl font-bold text-red-500'>404 Not Found</h1>
    </div>
    </Layout>
  )
}

export default Not_found
