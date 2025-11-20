import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import carImg from "../assets/car.png";

const Car = () => {
  const navigate = useNavigate();
  const [price, setPrice] = useState("");
  const [interest, setInterest] = useState("");
  const [downPercent, setDownPercent] = useState(25);
  const [months, setMonths] = useState(48);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  const calculateCar = () => {
    if (price && interest) {
      const downPayment = price * (downPercent / 100);
      const loanAmount = price - downPayment;
      const totalInterest = loanAmount * (interest / 100) * (months / 12);
      const totalAmount = loanAmount + totalInterest;
      const monthly = totalAmount / months;
      setMonthlyPayment(monthly.toFixed(0));
    }
  };

  const resetForm = () => {
    setPrice(""); setInterest(""); setDownPercent(25); setMonths(48); setMonthlyPayment(0);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-lg border border-gray-100">
        <div className="text-center mb-6">
          <div className="bg-yellow-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-yellow-100">
            <img src={carImg} alt="Car" className="w-16 h-16 object-contain" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Car Calculator</h1>
          <p className="text-gray-500">วางแผนผ่อนรถ</p>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-600 mb-1 block">ราคารถ (บาท)</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-400 outline-none bg-gray-50" placeholder="เช่น 800000" />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">ดอกเบี้ยต่อปี (%)</label>
            <input type="number" value={interest} onChange={(e) => setInterest(e.target.value)} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-400 outline-none bg-gray-50" placeholder="เช่น 1.99" />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-2 block">เงินดาวน์ ({downPercent}%)</label>
            <div className="flex flex-wrap gap-2">
              {[15, 20, 25, 30, 35].map((pct) => (
                <button key={pct} onClick={() => setDownPercent(pct)} className={`px-3 py-1 rounded-lg text-sm border transition ${downPercent === pct ? 'bg-yellow-500 text-white border-yellow-500' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}>
                  {pct}%
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">ระยะเวลาผ่อน (เดือน)</label>
            <select value={months} onChange={(e) => setMonths(Number(e.target.value))} className="w-full p-3 border border-gray-300 rounded-xl bg-white focus:ring-2 focus:ring-yellow-400 outline-none">
              {[12, 24, 36, 48, 60, 72, 84].map((m) => (<option key={m} value={m}>{m} เดือน ({m/12} ปี)</option>))}
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={calculateCar} className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-xl font-bold shadow-md active:scale-95 transition">คำนวณค่างวด</button>
            <button onClick={resetForm} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 rounded-xl font-bold transition">ล้างข้อมูล</button>
          </div>
        </div>
        {monthlyPayment > 0 && (
          <div className="mt-6 text-center p-4 bg-yellow-50 rounded-xl border border-yellow-200">
            <p className="text-gray-800 font-medium">ต้องผ่อนชำระเดือนละ</p>
            <p className="text-yellow-600 text-4xl font-extrabold my-1">{Number(monthlyPayment).toLocaleString()}</p>
            <p className="text-gray-500 text-sm">บาท / เดือน</p>
          </div>
        )}
        <div className="mt-6 text-center">
          <button onClick={() => navigate('/')} className="text-gray-400 hover:text-gray-600 font-medium transition">← กลับหน้าหลัก</button>
        </div>
      </div>
    </div>
  );
};

export default Car;