import React from "react";
import {useNavigate} from "react-router";

const Bai3: React.FC = () => {
  const navigate = useNavigate(); 
  const goBackHome =() =>{
    navigate("/")
  }
  return (
    <div>
      <h1>Bài 3</h1>
      <p>Nội dung bài 3</p>

     <div className="flex gap-5 justify-end mt-5 px-3">
            <button className="border px-4 py-1 bg-red-500 rounded-2xl 
                                transition-all duration-200 ease-in-out
                                hover:bg-red-600 hover:scale-105">
                Cập nhật
            </button>

            <button
                className="border px-3 py-1 rounded-2xl cursor-pointer 
                        transition-all duration-200 ease-in-out
                        hover:bg-gray-200 hover:scale-105"
                onClick={goBackHome}
            >
                Đóng
            </button>
            </div>
    </div>
  );
};

export default Bai3;