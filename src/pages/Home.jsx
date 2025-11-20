import React from "react";
import { Link } from "react-router-dom";
import cal from "../assets/cal.png";
import bmiImg from "../assets/bmi.png";
import bmrImg from "../assets/bmr.png";
import carImg from "../assets/car.png";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 font-sans">
      {/* Logo / Title Area */}
      <div className="text-center mb-10">
        <div className="bg-white p-4 rounded-2xl shadow-lg inline-block mb-4">
          <img src={cal} alt="Calculator" className="w-20 h-20 object-contain mx-auto" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mt-4">เครื่องมือคำนวณออนไลน์</h1>
        <p className="text-gray-500 mt-2">เลือกการคำนวณที่คุณต้องการจากรายการด้านล่าง</p>
      </div>                      

      {/* Cards Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
        
        {/* BMI Card */}
        <Link to="/bmi" className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center border border-gray-100">
          <div className="bg-blue-100 p-4 rounded-full mb-4">
            <img src={bmiImg} alt="BMI" className="w-16 h-16 object-contain" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">BMI (ดัชนีมวลกาย)</h2>
          <p className="text-sm text-gray-500 mt-2">คำนวณว่าน้ำหนักของคุณเหมาะสมกับส่วนสูงหรือไม่</p>
        </Link>

        {/* BMR Card */}
        <Link to="/bmr" className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center border border-gray-100">
          <div className="bg-orange-100 p-4 rounded-full mb-4">
            <img src={bmrImg} alt="BMR" className="w-16 h-16 object-contain" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">BMR (อัตราการเผาผลาญ)</h2>
          <p className="text-sm text-gray-500 mt-2">คำนวณพลังงานขั้นต่ำที่ร่างกายต้องการในแต่ละวัน</p>
        </Link>

        {/* Car Installment Card */}
        <Link to="/car" className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center border border-gray-100">
          <div className="bg-yellow-100 p-4 rounded-full mb-4">
            <img src={carImg} alt="Car" className="w-16 h-16 object-contain" />
          </div>
          <h2 className="text-xl font-bold text-gray-800">คำนวณค่างวดรถ</h2>
          <p className="text-sm text-gray-500 mt-2">วางแผนการผ่อนรถ คำนวณยอดจัดและดอกเบี้ย</p>
        </Link>

      </div>
    </div>
  );
};

export default Home;