import React, { useState } from 'react'

const About = () => {
  const [Text, setText] = useState()
  return (
    <>
     <input
     onChange={(e) => {
      setText(e.target.value)
     }}
     className='input input-primary' type="text" />
    <div className='my-5'>{Text}</div>
    </>
   
  );
}

export default About