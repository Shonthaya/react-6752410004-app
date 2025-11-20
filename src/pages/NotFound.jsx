import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-4 font-sans">
      <h1 className="text-9xl font-extrabold text-gray-200">404</h1>
      <p className="text-2xl font-bold text-gray-800 mt-4">ไม่พบหน้านี้</p>
      <p className="text-gray-500 mt-2 mb-8">ขออภัย หน้าเว็บที่คุณค้นหาอาจถูกลบ หรือคุณพิมพ์ URL ผิด</p>
      <Link to="/" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg">
        กลับหน้าหลัก
      </Link>
    </div>
  );
};

export default NotFound;