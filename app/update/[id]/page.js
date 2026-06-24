import Link from "next/link";
import { updateBlog } from "@/utils/updateBlog";

async function getBlogById(id)
{
  const blog = await fetch(`http://localhost:3000/api/blog/${id}`);  

  if(!blog.ok) return [];
  return blog.json();
}

export default async function Update({ params }){
  const { id } = await params;
  const blog = await getBlogById(id);
  return (
    <div className="min-h-screen bg-gray-50 py-4">
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-7 text-center">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">
            Update <span className="text-blue-600">Post</span>
          </h1>
          <p className="text-gray-500 font-medium">แก้ไขโพสต์ของคุณ</p>
        </div>

        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl p-10">
          <form action={updateBlog} className="space-y-8">
            <input type="hidden" name="id" value={blog._id} />
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">ชื่อบทความ (Title)</label>
              <input 
                type="text" 
                placeholder="ระบุหัวข้อที่น่าสนใจ..."
                name="title"
                defaultValue={blog.title}
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-50/50 focus:border-blue-600 outline-none transition-all text-lg font-bold placeholder:font-normal placeholder:text-gray-300"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">คำอธิบายสั้นๆ (Subtitle)</label>
              <input 
                type="text" 
                placeholder="สรุปเนื้อหาให้น่าอ่านใน 1 ประโยค..."
                name="subtitle"
                defaultValue={blog.subtitle}
                className="w-full px-5 py-3 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-50/50 focus:border-blue-600 outline-none transition-all placeholder:text-gray-300"
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">หมวดหมู่ (Category)</label>
              <input 
                type="text" 
                placeholder="เช่น Technology, Lifestyle, AI"
                defaultValue={blog.category}
                name="category"
                className="w-full px-5 py-3 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-50/50 focus:border-blue-600 outline-none transition-all placeholder:text-gray-300"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">URL รูปภาพหน้าปก (Image URL)</label>
              <input 
                type="url" 
                placeholder="https://images.unsplash.com/..."
                defaultValue={blog.imageUrl}
                name="imageUrl"
                className="w-full px-5 py-3 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-50/50 focus:border-blue-600 outline-none transition-all font-mono text-sm placeholder:font-sans placeholder:text-gray-300"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">เนื้อหาบทความ (Content)</label>
              <textarea 
                rows="8" 
                placeholder="เริ่มเขียนเนื้อหาของคุณตรงนี้..."
                defaultValue={blog.content}
                name="content"
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-blue-50/50 focus:border-blue-600 outline-none transition-all leading-relaxed placeholder:text-gray-300"
              ></textarea>
            </div>

            <div className="flex items-center justify-end space-x-4 pt-4">
              <Link 
                href="/blog"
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
  );
}