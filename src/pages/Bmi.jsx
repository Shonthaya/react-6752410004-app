import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import bmiImg from "../assets/bmi.png";

const Bmi = () => {
  const navigate = useNavigate();
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(0);
  const [resultText, setResultText] = useState("");
  const [resultColor, setResultColor] = useState("text-gray-800");

  const calculateBMI = () => {
    if (weight && height) {
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
      setBmi(bmiValue);

      if(bmiValue < 18.5) { setResultText("น้ำหนักน้อย / ผอม"); setResultColor("text-blue-50 0"); }
      else if(bmiValue < 23) { setResultText("ปกติ (สุขภาพดี)"); setResultColor("text-green-500"); }
      else if(bmiValue < 25) { setResultText("ท้วม / โรคอ้วนระดับ 1"); setResultColor("text-yellow-500"); }
      else if(bmiValue < 30) { setResultText("อ้วน / โรคอ้วนระ ดับ 2"); setResultColor("text-orange-500"); }
      else { setResultText("อ้วนมาก / โรคอ้วนระดับ 3"); setResultColor("text-red-500"); }
    }
  };

  const resetForm = () => {
    setWeight("");
    setHeight("");
    setBmi(0);
    setResultText("");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-gray-100">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="bg-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-blue-100">
            <img src={bmiImg} alt="BMI" className="w-16 h-16 object-contain" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">BMI Calculator</h1>
          <p className="text-gray-500">เช็คเกณฑ์น้ำหนักมาตรฐาน</p>
        </div>

        {/* Form */} 
        <div className="space-y-5">
          <div>
            <label className="block text-gray-700 font-medium mb-2">น้ำหนัก (kg)</label>
            <input
              type="number"
              placeholder="เช่น 65"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">ส่วนสูง (cm)</label>
            <input
              type="number"
              placeholder="เช่น 170"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50"
            />
          </div>

          <button onClick={calculateBMI} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-200 transition transform active:scale-95">
            คำนวณ BMI
          </button>
          <button onClick={resetForm} className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-xl transition">
            เริ่มใหม่
          </button>
        </div>

        {/* Result */}
        {bmi > 0 && (
          <div className="mt-8 text-center p-4 bg-blue-50 rounded-xl border border-blue-100 animate-pulse">
            <p className="text-gray-600 mb-1">ค่า BMI ของคุณคือ</p>
            <p className="text-4xl font-extrabold text-blue-600">{bmi}</p>
            <p className={`text-lg font-bold mt-2 ${resultColor}`}>{resultText}</p>
          </div>
        )}

        {/* Footer Button */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <button onClick={() => navigate('/')} className="w-full text-gray-400 hover:text-gray-600 font-medium transition">
            ← กลับหน้าหลัก
          </button>
        </div>
      </div>
    </div>
  );
};

export default Bmi;