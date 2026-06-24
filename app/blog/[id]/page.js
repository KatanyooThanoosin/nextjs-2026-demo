import DeleteButton from "./_components/deleteButton";
import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/utils/formateDate";

async function getBlogById(id)
{
  const blog = await fetch(`http://localhost:3000/api/blog/${id}`);  

  if(!blog.ok) return [];
  return blog.json();
}

export default async function page({ params }) {
  const { id } = await params;
  const blog = await getBlogById(id);
  return (
    <div>
      <header className="pt-5 pb-3">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-4 mb-2">
            <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
              {blog.category}
            </span>
            <span className="text-gray-400 text-sm font-medium">
              {formatDate(blog.updatedAt)}
            </span>
          </div>

          <h1 className="text-4xl font-black text-gray-900 leading-[1.15] mb-2 tracking-tight max-w-3xl mx-auto">
            {blog.title}
          </h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 mb-15">
        <div className="relative group w-full h-[500px]">
          <div className="absolute -inset-1 bg-blue-100 rounded-[2.5rem] blur opacity-25"></div>
          <Image
            src={blog.imageUrl}
            alt="Blog Cover"
            fill
            className="relative object-cover rounded-[2rem] shadow-sm border border-gray-100"
          />
        </div>
      </div>

      <article className="max-w-2xl mx-auto px-6 pb-24">
        <div className="prose prose-lg prose-gray max-w-none text-gray-700">
          <p className="text-xl leading-relaxed text-gray-600 mb-8 font-light border-l-4 border-blue-500 pl-6">
            {blog.subtitle}
          </p>
          
          <p className="mb-6 leading-[1.8]">
            {blog.content}
          </p>
        </div>
      </article>

      <div className="flex items-center justify-center border-b border-gray-100 pb-8 mb-10">
        <div className="flex items-center space-x-2">
          <Link
            href={`/update/${blog._id}`}
            className="flex items-center px-4 py-2 bg-gray-50 text-gray-600 rounded-xl text-sm font-bold hover:bg-blue-50 hover:text-blue-600 transition-all border border-transparent hover:border-blue-100"
          >
            แก้ไข
          </Link>

          <DeleteButton id={blog._id} />
        </div>
      </div>
    </div>
  );
}
