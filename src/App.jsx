import React, { useState } from 'react';
import MenuCard from './components/MenuCard';
import menuData from './data/menu';

function App() {
  // ✅ App.jsx State: cartCount
  const [cartCount, setCartCount] = useState(0);

  // เพิ่มจำนวนสินค้าเข้าตะกร้า
  const handleAddCart = () => {
    setCartCount((prev) => prev + 1);
  };

  // ⭐ Bonus: ลดจำนวนสินค้าออกจากตะกร้า
  const handleRemoveCart = () => {
    setCartCount((prev) => (prev > 0 ? prev - 1 : 0));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ✅ Navbar แสดง cart count */}
      <nav className="bg-white shadow-sm sticky top-0 z-10 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">☕</span>
            <span className="font-extrabold text-xl text-gray-800">Cafe Menu</span>
          </div>

          {/* Cart Box บน Navbar */}
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-4 py-2 rounded-2xl shadow-inner">
            <span className="text-xl">🛒</span>
            <span className="text-sm font-bold text-gray-700">ตะกร้า</span>
            
            {/* ⭐ Bonus: Badge สีแดงแสดง count */}
            <span className="bg-rose-500 text-white text-xs font-black px-2.5 py-0.5 rounded-full shadow-sm">
              {cartCount}
            </span>
            <span className="text-xs text-gray-500 font-medium">รายการ</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            🍹 เมนูเครื่องดื่ม & ขนมหวาน
          </h1>
          <p className="mt-2 text-gray-600 text-sm sm:text-base">
            เลือกเมนูที่คุณชื่นชอบ แล้วกดใส่ตะกร้าได้เลย!
          </p>
        </header>

        {/* Menu Grid Layout */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {menuData.map((item) => (
            <MenuCard
              key={item.id}
              {...item}
              onAddCart={handleAddCart}
              onRemoveCart={handleRemoveCart}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;