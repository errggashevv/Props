import React from 'react'

export default function Main({ data }) {
  return (
    <div className='box'>
      {data.map(item => (
        <div className='card'>
          <img src={item.img} alt/>
          <h2>{item.name}</h2>
          <p>{item.occupation}</p>
          <p>{item.work}</p>
        </div>
      ))}
    </div>
  )
}
