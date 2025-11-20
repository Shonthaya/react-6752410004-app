import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import bmrImg from "../assets/bmr.png";

const Bmr = () => {
  const navigate = useNavigate();
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [bmr, setBmr] = useState(0);

  const calculateBMR = () => {
    if (weight && height && age) {
      let bmrValue = 0;
      // สูตร Mifflin-St Jeor
      if (gender === "male") {
        bmrValue = 10 * weight + 6.25 * height - 5 * age + 5;
      } else {
        bmrValue = 10 * weight + 6.25 * height - 5 * age - 161;
      }
      setBmr(bmrValue.toFixed(0));
    }
  };

  const resetForm = () => {
    setWeight("");
    setHeight("");
    setAge("");
    setBmr(0);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <div className="bg-orange-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-orange-100">
            <img src={bmrImg} alt="BMR" className="w-16 h-16 object-contain" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">BMR Calculator</h1>
          <p className="text-gray-500">หาค่าพลังงานพื้นฐานต่อวัน</p>
        </div>
        <div className="space-y-4">
          <input type="number" placeholder="น้ำหนัก (kg)" value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 outline-none bg-gray-50" />
          <input type="number" placeholder="ส่วนสูง (cm)" value={height} onChange={(e) => setHeight(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 outline-none bg-gray-50" />
          <input type="number" placeholder="อายุ (ปี)" value={age} onChange={(e) => setAge(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-500 outline-none bg-gray-50" />
          <div className="flex gap-4 justify-center py-2">
            <label className={`flex items-center gap-2 px-4 py-2 rounded-lg border cursor-pointer transition ${gender === 'male' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'border-gray-200'}`}>
              <input type="radio" name="gender" value="male" checked={gender === "male"} onChange={() => setGender("male")} className="accent-blue-600" /> ชาย
            </label>
            <label className={`flex items-center gap-2 px-4 py-2 rounded-lg border cursor-pointer transition ${gender === 'female' ? 'bg-pink-50 border-pink-200 text-pink-700' : 'border-gray-200'}`}>
              <input type="radio" name="gender" value="female" checked={gender === "female"} onChange={() => setGender("female")} className="accent-pink-500" /> หญิง
            </label>
          </div>
          <button onClick={calculateBMR} className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-3 rounded-xl shadow-lg transform active:scale-95 transition">คำนวณ BMR</button>
          <button onClick={resetForm} className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-xl transition">ล้างค่า</button>
        </div>
        {bmr > 0 && (
          <div className="mt-6 text-center p-4 bg-orange-50 rounded-xl border border-orange-100">
            <p className="text-gray-600">ร่างกายต้องการพลังงานขั้นต่ำ</p>
            <p className="text-4xl font-extrabold text-orange-600 mt-1">{bmr} <span className="text-lg font-normal text-gray-500">kcal/วัน</span></p>
          </div>
        )}
        <div className="mt-6 pt-4 border-t border-gray-100 text-center">
          <button onClick={() => navigate('/')} className="text-gray-400 hover:text-gray-600 font-medium transition">← กลับหน้าหลัก</button>
        </div>
      </div>
    </div>
  );
};

export default Bmr;