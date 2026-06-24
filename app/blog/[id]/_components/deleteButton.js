"use client";

import { redirect } from "next/navigation";

export default function DeleteButton({ id }) {
  const onClickHandler = async () => {
    const isConfirm = confirm("คุณแน่ใจใช่ไหมที่จะลบโพสต์นี้?");
    if (!isConfirm) return;

    const res = await fetch(`http://localhost:3000/api/blog/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      alert("ลบโพสต์สำเร็จแล้ว");
      redirect('/');
    } else {
      alert("เกิดข้อผิดพลาดในการลบ");
    }
  };

  return (
    <button
      onClick={onClickHandler}
      className="flex items-center px-4 py-2 bg-red-50 text-red-500 rounded-xl text-sm font-bold hover:bg-red-500 hover:text-white transition-all border border-red-100 hover:border-transparent"
    >
      ลบโพสต์
    </button>
  );
}
