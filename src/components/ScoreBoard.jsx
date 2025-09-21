import React from 'react'

const ScoreBoard = ({score}) => {
    console.log(score);
  return (
    <div className='flex justify-between w-[380px] mb-4 text-lg font-semibold'> 
    <div className='text-[#38DDF8]'>You (X) : {score.X}</div>
    <div className='text-[#F47286]'>AI (O) : {score.O}</div>
    </div>
  )
}

export default ScoreBoard