import Blog from "@/components/blog";

async function getBlogs()
{
  const blogs = await fetch('http://localhost:3000/api/blog/');  

  if(!blogs.ok) return [];
  return blogs.json();
}


export default async function Home() {
  const blogs = await getBlogs();
  
  return (
    <>
      <div className="flex items-end justify-center pb-4 mt-3 text-center">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight">
            Latest <span className="text-blue-600">Articles</span>
          </h2>
          <p className="text-gray-500 mt-2 text-sm font-medium">
            อัปเดตเทรนด์โลก และบทความที่น่าสนใจจากทีมงานของเรา
          </p>
        </div>
      </div>
      {blogs.map((blog) => (
        <Blog key={blog._id} blog={blog}/>
      ))}
    </>
  );
}
