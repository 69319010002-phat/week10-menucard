import React, { useState } from 'react';

const MenuCard = ({
  name,
  price,
  emoji,
  category,
  description,
  isBestseller = false,
  onAddCart,      // Callback รับจาก App.jsx
  onRemoveCart,   // ⭐ Bonus: Callback สำหรับลบออกจากตะกร้า
}) => {
  // ✅ State ประจำ MenuCard
  const [liked, setLiked] = useState(false);           // liked state (boolean)
  const [likes, setLikes] = useState(0);               // likes state (number เริ่มที่ 0)
  const [showDetail, setShowDetail] = useState(false); // ⭐ Bonus: toggle description
  const [itemCartCount, setItemCartCount] = useState(0); // นับจำนวนชิ้นของการ์ดนี้ในตะกร้า

  // ฟังก์ชันกด Like / Unlike สลับ 🤍 / ❤️
  const handleLikeToggle = () => {
    if (liked) {
      setLiked(false);
      setLikes(likes - 1);
    } else {
      setLiked(true);
      setLikes(likes + 1);
    }
  };

  // ฟังก์ชันกดใส่ตะกร้า
  const handleAddToCart = () => {
    setItemCartCount(itemCartCount + 1);
    if (onAddCart) onAddCart();
  };

  // ⭐ Bonus: ฟังก์ชันกดลบออกจากตะกร้า
  const handleRemoveFromCart = () => {
    if (itemCartCount > 0) {
      setItemCartCount(itemCartCount - 1);
      if (onRemoveCart) onRemoveCart();
    }
  };

  return (
    <div
      /* ⭐ Bonus: className เปลี่ยนสีและใส่กรอบเมื่อ liked */
      className={`p-5 rounded-2xl border transition-all duration-300 shadow-sm hover:shadow-md ${
        liked
          ? 'bg-rose-50/80 border-rose-400 ring-2 ring-rose-300'
          : isBestseller
          ? 'bg-amber-50/40 border-amber-300'
          : 'bg-white border-gray-200'
      }`}
    >
      {/* ส่วนบน: อีโมจิ + Badge ขายดี */}
      <div className="flex justify-between items-start mb-2">
        <span className="text-4xl">{emoji}</span>
        {isBestseller && (
          <span className="bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
            ⭐ ขายดี
          </span>
        )}
      </div>

      {/* หมวดหมู่ */}
      {category && (
        <span className="text-xs font-medium text-gray-400 uppercase tracking-wider block mb-1">
          {category}
        </span>
      )}

      {/* ชื่อเมนู และ ราคา */}
      <h3 className="text-lg font-bold text-gray-800 mb-1">{name}</h3>
      <p className="text-base font-semibold text-rose-600 mb-3">฿{price}</p>

      {/* ⭐ Bonus: ปุ่ม "ดูรายละเอียด" toggle description */}
      <div className="mb-4">
        <button
          onClick={() => setShowDetail(!showDetail)}
          className="text-xs text-indigo-600 hover:text-indigo-800 font-medium underline focus:outline-none mb-1 cursor-pointer"
        >
          {showDetail ? '🙈 ซ่อนรายละเอียด' : '🔍 ดูรายละเอียด'}
        </button>
        {showDetail && (
          <p className="text-xs text-gray-600 bg-gray-50 p-2.5 rounded-lg border border-gray-100 mt-1">
            {description}
          </p>
        )}
      </div>

      {/* Action Zone: ปุ่ม Like + ปุ่มจัดการตะกร้า */}
      <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
        <div className="flex items-center justify-between">
          {/* ✅ ปุ่ม Like toggle 🤍/❤️ + นับ */}
          <button
            onClick={handleLikeToggle}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              liked
                ? 'bg-rose-100 text-rose-600 font-bold scale-105'
                : 'bg-gray-100 text-gray-600 hover:bg-rose-50 hover:text-rose-500'
            }`}
          >
            <span>{liked ? '❤️' : '🤍'}</span>
            <span>{likes}</span>
          </button>

          {/* จำนวนชิ้นของการ์ดนี้ที่อยู่ในตะกร้า */}
          {itemCartCount > 0 && (
            <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">
              ในตะกร้า: {itemCartCount}
            </span>
          )}
        </div>

        {/* ปุ่มจัดการตะกร้า */}
        <div className="flex gap-1.5 mt-1">
          {/* ✅ ปุ่ม "ใส่ตะกร้า" */}
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold py-2 px-3 rounded-xl shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>+</span> ใส่ตะกร้า
          </button>

          {/* ⭐ Bonus: ปุ่มลบออกจากตะกร้า */}
          {itemCartCount > 0 && (
            <button
              onClick={handleRemoveFromCart}
              className="bg-rose-100 hover:bg-rose-200 text-rose-600 text-xs font-bold py-2 px-3 rounded-xl transition-all active:scale-95 cursor-pointer"
            >
              - ลบ
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuCard;