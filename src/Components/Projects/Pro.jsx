import React from 'react'

const Pro = () => {
    return (
       

            <div className='p-[10px] bg-green-200'>
                <h1 className='font-sans text-2xl md:text-4xl font-bold'>Projects</h1>

                <div className='flex flex-wrap gap-[20px] mt-5'>
                    <div className="rounded-full bg-blue-800 text-white px-4 py-1 text-sm font-medium shadow inline-block">
                        JavaScript
                    </div>
                    <div className="rounded-full bg-blue-800 text-white px-4 py-1 text-sm font-medium shadow inline-block">
                        React
                    </div>
                    <div className="rounded-full bg-blue-800 text-white px-4 py-1 text-sm font-medium shadow inline-block">
                        Node js
                    </div>
                    <div className="rounded-full bg-blue-800 text-white px-4 py-1 text-sm font-medium shadow inline-block">
                        MongoDB
                    </div>
                </div>
            </div>

        
    )
}

export default Pro