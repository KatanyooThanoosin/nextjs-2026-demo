import "./globals.css";

import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <nav className="bg-white border-b border-gray-100 mx-auto px-6 flex justify-between h-20 items-center">
          <div className="flex items-center">
            <Link
              href="/"
              className="text-2xl font-extrabold text-blue-600 cursor-pointer tracking-tight"
            >
              NEWS
            </Link>
          </div>

          <div className="flex items-center space-x-10">
            <div className="flex space-x-8">
              <Link
                href="/"
                className="text-gray-600 hover:text-blue-600 transition duration-300 font-medium"
              >
                Home
              </Link>
              <Link
                href="/create"
                className="text-gray-600 hover:text-blue-600 transition duration-300 font-medium"
              >
                Create
              </Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
