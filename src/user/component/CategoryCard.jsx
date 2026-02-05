import React from 'react'

function CategoryCard({image}) {
  return (
    <div className='max-w-60 md:max-w-70 relative '>
      <img src={image} className='object-fit rounded-3xl' alt="" />
    </div>
  )
}

export default CategoryCard
