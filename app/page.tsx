'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreateProduct() {
  const router = useRouter();
  
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    try {
      const res = await fetch('http://localhost:3000/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, price: Number(price), description }),
      });

      if (res.ok) {
        router.push('/product');
      } else {
        const errorData = await res.json();
        if (Array.isArray(errorData.message)) {
          setErrorMessage(errorData.message.join(', '));
        } else {
          setErrorMessage(errorData.message || 'เกิดข้อผิดพลาดในการบันทึก');
        }
      }
    } catch (error) {
      setErrorMessage('ไม่สามารถเชื่อมต่อกับ Server ได้');
    }
  };

  return (
    <div className="min-h-screen bg-[#1b2838] flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-[#2a475e]/50 backdrop-blur-md p-8 rounded border border-[#316282] shadow-2xl">
        
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white uppercase tracking-widest">
            เพิ่มสินค้า <span className="text-[#66c0f4]">Steam Store</span>
          </h1>
          <div className="h-0.5 w-full bg-gradient-to-r from-[#66c0f4] to-transparent mt-2"></div>
        </div>

        {/* 🚨 Steam Style Error Message */}
        {errorMessage && (
          <div className="mb-6 p-4 bg-[#4e1a1a] border border-[#ff4d4d] text-[#ffbaba] text-sm rounded animate-pulse">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold uppercase">! เกิดข้อผิดพลาด</span>
            </div>
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[#8f98a0] text-xs uppercase font-bold mb-1.5">ชื่อสินค้า</label>
            <input 
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              className="w-full bg-[#101822] border border-[#2a475e] text-white rounded px-4 py-2.5 focus:border-[#66c0f4] focus:outline-none transition-all shadow-inner"
            />
          </div>

          <div>
            <label className="block text-[#8f98a0] text-xs uppercase font-bold mb-1.5">ราคา (THB)</label>
            <input 
              type="number" 
              value={price} 
              onChange={e => setPrice(e.target.value)} 
              className="w-full bg-[#101822] border border-[#2a475e] text-white rounded px-4 py-2.5 focus:border-[#66c0f4] focus:outline-none transition-all shadow-inner"
            />
          </div>

          <div>
            <label className="block text-[#8f98a0] text-xs uppercase font-bold mb-1.5">รายละเอียด</label>
            <textarea 
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              rows={3}
              className="w-full bg-[#101822] border border-[#2a475e] text-white rounded px-4 py-2.5 focus:border-[#66c0f4] focus:outline-none transition-all resize-none shadow-inner"
            />
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-[#66c0f4] to-[#417a9b] hover:from-[#7bcfff] hover:to-[#5196bf] text-white font-bold py-3 rounded shadow-lg transition-all active:scale-[0.97]"
            >
              บันทึกสินค้า
            </button>
            
            <Link 
              href="/product" 
              className="text-center text-[#67c1f5] hover:text-white text-sm transition-colors font-medium"
            >
              ย้อนกลับไปยังรายการ
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}