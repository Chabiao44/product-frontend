'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(`http://localhost:3000/products/${id}`);
      if (res.ok) {
        const data = await res.json();
        setName(data.name);
        setPrice(data.price);
        setDescription(data.description);
      } else {
        alert('ไม่พบสินค้านี้');
        router.push('/product');
      }
    };
    fetchData();
  }, [id, router]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:3000/products/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, price: Number(price), description }),
      });

      if (res.ok) {
        router.push('/product');
      } else {
        alert('แก้ไขไม่สำเร็จ');
      }
    } catch (error) {
      alert('Error updating product');
    }
  };

  return (
    // พื้นหลังสีน้ำเงินเข้มแบบ Steam
    <div className="min-h-screen bg-[#1b2838] text-[#c7d5e0] p-8 font-sans">
      <div className="max-w-2xl mx-auto bg-[#2a475e] bg-opacity-40 p-8 rounded-lg shadow-2xl border border-white/5">
        
        {/* Header ส่วนหัว */}
        <h1 className="text-3xl font-bold mb-8 uppercase tracking-widest text-white border-b border-[#66c0f4] pb-4">
          แก้ไขสินค้า <span className="text-[#66c0f4]">ID: {id}</span>
        </h1>

        <form onSubmit={handleUpdate} className="space-y-6">
          {/* ช่องกรอกชื่อ */}
          <div>
            <label className="block text-sm font-medium mb-2 text-[#66c0f4]">ชื่อสินค้า</label>
            <input 
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              required 
              className="w-full bg-[#101822] border border-[#2a475e] rounded px-4 py-2 focus:outline-none focus:border-[#66c0f4] transition-colors text-white"
            />
          </div>

          {/* ช่องกรอกราคา */}
          <div>
            <label className="block text-sm font-medium mb-2 text-[#66c0f4]">ราคา (THB)</label>
            <input 
              type="number" 
              value={price} 
              onChange={e => setPrice(e.target.value)} 
              required 
              className="w-full bg-[#101822] border border-[#2a475e] rounded px-4 py-2 focus:outline-none focus:border-[#66c0f4] transition-colors text-white"
            />
          </div>

          {/* ช่องกรอกรายละเอียด */}
          <div>
            <label className="block text-sm font-medium mb-2 text-[#66c0f4]">รายละเอียด</label>
            <textarea 
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              rows={4}
              className="w-full bg-[#101822] border border-[#2a475e] rounded px-4 py-2 focus:outline-none focus:border-[#66c0f4] transition-colors text-white resize-none"
            />
          </div>

          {/* ปุ่มกดสไตล์ Steam */}
          <div className="flex items-center gap-4 pt-4">
            <button 
              type="submit" 
              className="bg-gradient-to-r from-[#75b022] to-[#588a1b] hover:from-[#8ed629] hover:to-[#6a9922] text-white font-semibold py-2 px-8 rounded shadow-lg transition-all duration-200"
            >
              อัปเดตข้อมูล
            </button>
            
            <Link 
              href="/product" 
              className="text-[#c7d5e0] hover:text-white transition-colors underline underline-offset-4"
            >
              ยกเลิก
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}