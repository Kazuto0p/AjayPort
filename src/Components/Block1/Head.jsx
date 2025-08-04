import React from 'react';
import chatImg from '../../assets/Chat.png';

const Head = () => {
  return (
    <div className="flex flex-row items-center justify-center gap-10 bg-green-500 p-6 min-h-[50vh]">
      <div className="text-center md:text-left">
        <h1 className="font-sans text-4xl md:text-6xl font-bold">Hello, I'm</h1>
        <h1 className="text-4xl md:text-6xl text-white font-semibold">Ajay V Nair</h1>
        <div className="mt-[20px] rounded-full bg-blue-800 text-white px-4 py-1 text-sm font-medium shadow inline-block">
          Frontend Developer
        </div>



      </div>
      <div>
        <img src={chatImg} alt="ChatGPT Image" className="w-60 h-60 object-cover rounded-full" />
      </div>
    </div>
  );
};

export default Head;
