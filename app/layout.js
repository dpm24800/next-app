// app/layout.js
import Link from 'next/link'; // 1. Import Link
import "./globals.css";

export const metadata = {
  title: {
    default: "My Next.js Blog",
    template: "%s | My Next.js Blog",
  },
  description: "A simple blog built with Next.js, React, and Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* <body style={{ margin: 0, fontFamily: 'sans-serif' }}> */}
      <body className="bg-gray-50 min-h-screen">
        
        {/* --- THIS IS YOUR NEW NAVBAR --- */}
        {/* <nav style={{ 
          padding: '1rem', 
          backgroundColor: '#333', 
          display: 'flex', 
          gap: '1.5rem' 
        }}> */}
        <nav className="bg-gray-800 text-white px-6 py-4 flex gap-6 justify-center">
          {/* <Link href="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>🏠 Home</Link>
          <Link href="/about" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>📄 About</Link>
          <Link href="/posts" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>📝 Posts</Link>
          <Link href="/posts/new" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}> ➕ New Post </Link> */}
          <Link href="/" className="font-bold hover:text-blue-300 transition"> 🏠 Home </Link>
          <Link href="/about" className="font-bold hover:text-blue-300 transition"> 📄 About </Link>
          <Link href="/posts" className="font-bold hover:text-blue-300 transition"> 📝 Posts </Link>
          <Link href="/posts/new" className="font-bold hover:text-blue-300 transition"> ➕ New Post </Link>
        </nav>

        {/* --- THIS IS WHERE YOUR PAGES GO --- */}
        {/* {children} is a special prop that renders the actual page (like page.js) */}
        {children}

      </body>
    </html>
  );
}