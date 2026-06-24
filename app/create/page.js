import Link from "next/link";
import { createBlog } from "@/utils/createBlog";

export default function page() {
  return (
    <div className="min-h-screen bg-gray-50 py-4">
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-7 text-center">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">
            Create <span className="text-blue-600">New Post</span>
          </h1>
          <p className="text-gray-500 font-medium">แบ่งปันเรื่องราวและเทคโนโลยีใหม่ๆ ให้กับโลกใบนี้</p>
        </div>

        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl p-10">
          <form action={createBlog} className="space-y-8">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">ชื่อบทความ (Title)</label>
              <input 
                type="text"
                name="title"
                placeholder="ระบุหัวข้อที่น่าสนใจ..."
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-50/50 focus:border-blue-600 outline-none transition-all text-lg font-bold placeholder:font-normal placeholder:text-gray-300"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">คำอธิบายสั้นๆ (Subtitle)</label>
              <input 
                type="text" 
                name="subtitle"
                placeholder="สรุปเนื้อหาให้น่าอ่านใน 1 ประโยค..."
                className="w-full px-5 py-3 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-50/50 focus:border-blue-600 outline-none transition-all placeholder:text-gray-300"
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">หมวดหมู่ (Category)</label>
              <input 
                type="text" 
                name="category"
                placeholder="เช่น Technology, Lifestyle, AI"
                className="w-full px-5 py-3 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-50/50 focus:border-blue-600 outline-none transition-all placeholder:text-gray-300"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">URL รูปภาพหน้าปก (Image URL)</label>
              <input 
                type="url" 
                name="imageUrl"
                placeholder="https://images.unsplash.com/..."
                className="w-full px-5 py-3 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-50/50 focus:border-blue-600 outline-none transition-all font-mono text-sm placeholder:font-sans placeholder:text-gray-300"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">เนื้อหาบทความ (Content)</label>
              <textarea 
                rows="8" 
                name="content"
                placeholder="เริ่มเขียนเนื้อหาของคุณตรงนี้..."
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-50/50 focus:border-blue-600 outline-none transition-all leading-relaxed placeholder:text-gray-300"
              ></textarea>
            </div>

            <div className="flex items-center justify-end space-x-4 pt-4">
              <Link 
                href="/"
                className="px-8 py-3 rounded-full font-bold text-gray-400 hover:text-gray-600 transition-colors"
              >
                ยกเลิก
              </Link>
              <button 
                type="submit"
                className="px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-bold shadow-lg shadow-blue-200 hover:scale-105 transition-all active:scale-95"
              >
                Publish Post
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}
