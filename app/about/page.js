// // app/about/page.js
// export default function About() {
//   return (
//     <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
//       <h1>About Page 📄</h1>
//       <p>You are now on the about page.</p>
//       <a href="/">Go back home</a>
//     </main>
//   );
// }

// app/about/page.js
export default function About() {
  return (
    // 👇 ADDED max-w-3xl (max width) and mx-auto (margin left/right auto) 👇
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">About Page 📄</h1>
      <p className="text-gray-600 leading-relaxed">
        You are now on the about page. This content is perfectly centered on the screen 
        and won't stretch out too wide on large monitors, making it much easier to read!
      </p>
    </main>
  );
}