'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Product } from '@/types/product';

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const API_URL = 'http://localhost:3000/products';

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching:', error);
    }
  };

  const handleDelete = async (id: number) => {
    const confirmDelete = confirm('คุณต้องการลบสินค้านี้ใช่หรือไม่?');
    if (!confirmDelete) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchProducts();
      } else {
        alert('ลบไม่สำเร็จ');
      }
    } catch (error) {
      alert('เกิดข้อผิดพลาด');
    }
  };

  return (
    <div className="min-h-screen bg-[#1b2838] text-[#c7d5e0] p-4 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header ส่วนบน */}
        <div className="flex justify-between items-center mb-8 border-b border-[#316282] pb-4">
          <h1 className="text-2xl font-bold text-white tracking-wider uppercase">
            คลังสินค้า <span className="text-[#66c0f4]">Steam Inventory</span>
          </h1>
          <Link href="/product/create">
            <button className="bg-[#4c6b22] hover:bg-[#689d2a] text-[#d2efa9] px-4 py-2 rounded text-sm font-bold transition-colors">
              + เพิ่มสินค้าใหม่
            </button>
          </Link>
        </div>

        {/* รายการสินค้าแบบ List Style เหมือน Steam Search */}
        <div className="space-y-2">
          {products.length > 0 ? (
            products.map((p) => (
              <div 
                key={p.id} 
                className="flex flex-col md:flex-row items-center bg-[#16202d] hover:bg-[#2a475e] transition-colors p-3 rounded group shadow-lg border-l-4 border-transparent hover:border-[#66c0f4]"
              >
                {/* ID & รูปจำลอง */}
                <div className="w-12 text-center font-mono text-[#4f94bc] font-bold">
                  #{p.id}
                </div>
                
                {/* ข้อมูลสินค้า */}
                <div className="flex-grow px-4 text-center md:text-left">
                  <h2 className="text-white font-semibold text-lg">{p.name}</h2>
                  <p className="text-sm text-[#8f98a0] line-clamp-1">{p.description}</p>
                </div>

                {/* ราคา */}
                <div className="px-6 py-2 text-[#c7d5e0] font-bold">
                  {p.price.toLocaleString()} THB
                </div>

                {/* ปุ่มจัดการ */}
                <div className="flex gap-2">
                  <Link href={`/product/${p.id}`}>
                    <button className="bg-[#213245] hover:bg-[#3d5a7a] text-[#66c0f4] px-4 py-2 rounded text-sm transition-all border border-[#3d5a7a]">
                      แก้ไข
                    </button>
                  </Link>
                  <button 
                    onClick={() => handleDelete(p.id)}
                    className="bg-[#a32b2b]/20 hover:bg-[#a32b2b] text-[#ff4d4d] hover:text-white px-4 py-2 rounded text-sm transition-all border border-[#a32b2b]/50"
                  >
                    ลบออก
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-[#0d121a] rounded text-[#4f94bc]">
              ไม่พบข้อมูลสินค้าในขณะนี้
            </div>
          )}
        </div>

      </div>
    </div>
  );
}