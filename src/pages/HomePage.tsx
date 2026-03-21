import React from "react";
import targetURL from '../images/image.png'

const HomePage: React.FC = () => {
  return (
    <div className="p-4 w-[50%] mx-auto">
    
      <div
        className="rounded-xl overflow-hidden relative cursor-pointer 
                   aspect-[366/108] w-full max-w-full"
        style={{
          backgroundImage: `url(${targetURL})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 z-10 flex flex-col justify-center px-3 overflow-hidden">
          <h3
            className="font-bold uppercase text-black whitespace-nowrap"
            style={{ fontSize: 'clamp(6px, 2vw, 18px)' }}
          >
            Vị trí hướng tới
          </h3>
          <h4
            className="font-medium text-cyan-500 whitespace-nowrap"
            style={{ fontSize: 'clamp(6px, 2.5vw, 20px)' }}
          >
            Giám đốc trung tâm kĩ thuật trường đại học hà nội
          </h4>
        </div>
      </div>
    </div>
  );
};

export default HomePage;