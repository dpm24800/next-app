// app/page.js
import Image from 'next/image'; // 1. Import the component
import Counter from './Counter'; // Import it

export default function Home() {
  return (
    // <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">Welcome Home! 👋</h1>
      {/* <h1>Welcome Home! 👋</h1> */}
      {/* <p>This is the home page. Look at this optimized image:</p> */}
      <p className="text-gray-600 mb-6">This is the home page. Look at this optimized image:</p>
      
      {/* 2. Use the Next.js Image component */}
      <Image 
        src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=800&auto=format&fit=crop&q=60" 
        alt="A beautiful mountain landscape"
        width={800}  // You MUST provide width and height so Next.js can prevent layout shift
        height={400}
        // style={{ borderRadius: '12px', marginTop: '1rem' }}
        className="rounded-xl mt-4 w-full h-auto shadow-lg" // 👈 Look how clean this is!
        priority // This tells Next.js to load this image immediately because it's at the top of the page
      />

      {/* Add the interactive component here */}
      <Counter />
    </main>
  );
}