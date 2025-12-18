'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreateProduct() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:3000/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, price: Number(price), description }),
      });

      if (res.ok) {
        router.push('/product');
      } else {
        alert('บันทึกไม่สำเร็จ');
      }
    } catch (error) {
      alert('Error saving product');
    }
  };

  return (
    <div className="min-h-screen bg-[#1b2838] flex items-center justify-center p-6">
      {/* Container หลักที่ใช้ดีไซน์กึ่งโปร่งใสแบบ Steam */}
      <div className="w-full max-w-lg bg-[#2a475e]/50 backdrop-blur-sm p-8 rounded-md border border-[#316282] shadow-2xl">
        
        {/* หัวข้อสไตล์ Steam Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-white uppercase tracking-tighter italic">
            สร้างรายการ <span className="text-[#66c0f4]">New Item</span>
          </h1>
          <div className="h-1 w-20 bg-[#66c0f4] mt-1"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* ชื่อสินค้า */}
          <div>
            <label className="block text-[#8f98a0] text-sm uppercase font-bold mb-2">
              Product Name
            </label>
            <input 
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              placeholder="กรอกชื่อสินค้าของคุณ..."
              required 
              className="w-full bg-[#101822] border border-[#2a475e] text-white rounded px-4 py-3 focus:ring-2 focus:ring-[#66c0f4] focus:outline-none transition-all placeholder:text-[#3d5a7a]"
            />
          </div>

          {/* ราคา */}
          <div>
            <label className="block text-[#8f98a0] text-sm uppercase font-bold mb-2">
              Price (THB)
            </label>
            <input 
              type="number" 
              value={price} 
              onChange={e => setPrice(e.target.value)} 
              placeholder="0.00"
              required 
              className="w-full bg-[#101822] border border-[#2a475e] text-white rounded px-4 py-3 focus:ring-2 focus:ring-[#66c0f4] focus:outline-none transition-all"
            />
          </div>

          {/* รายละเอียด */}
          <div>
            <label className="block text-[#8f98a0] text-sm uppercase font-bold mb-2">
              Description
            </label>
            <textarea 
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              placeholder="อธิบายรายละเอียดสินค้า..."
              rows={4}
              className="w-full bg-[#101822] border border-[#2a475e] text-white rounded px-4 py-3 focus:ring-2 focus:ring-[#66c0f4] focus:outline-none transition-all resize-none placeholder:text-[#3d5a7a]"
            />
          </div>

          {/* ปุ่มบันทึก - ใช้สีฟ้าเรืองแสงเหมือนปุ่ม Steam Replay ในรูป */}
          <div className="flex flex-col gap-3 pt-4">
            <button 
              type="submit" 
              className="w-full bg-[#66c0f4] hover:bg-[#417a9b] text-white font-bold py-3 rounded uppercase tracking-widest shadow-lg shadow-[#66c0f4]/10 transition-all active:scale-[0.98]"
            >
              บันทึกสินค้าลงคลัง
            </button>
            
            <Link 
              href="/product" 
              className="text-center text-[#8f98a0] hover:text-white text-sm transition-colors"
            >
              ยกเลิกและย้อนกลับ
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}