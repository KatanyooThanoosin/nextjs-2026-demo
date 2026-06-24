import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/utils/formateDate";

export default function Blog({ blog }) {
  
  return (
    <Link
      href={`/blog/${blog._id}`}
      className="max-w-4xl mx-auto px-6 py-2 flex flex-col space-y-6"
    >
      <div className="group flex bg-white rounded-2xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition-all duration-300 items-center">
        <div className="w-40 h-28 flex-shrink-0 overflow-hidden rounded-xl relative">
          <Image
            src={blog.imageUrl}
            alt="Blog Cover"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            fill
          />
        </div>

        <div className="ml-6 flex-grow">
          <span className="text-xs font-medium text-blue-600">
            {formatDate(blog.createdAt)}
          </span>

          <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors leading-snug my-1">
            {blog.title}
          </h3>

          <p className="text-gray-500 text-sm line-clamp-1">
            {blog.subtitle}
          </p>
        </div>
      </div>
    </Link>
  );
}
