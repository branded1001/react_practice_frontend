
// Contact.jsx
import React, { useEffect, useRef, useState } from "react";
import BIRDS from "vanta/dist/vanta.birds.min";
import * as THREE from "three";

const Contact = () => {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);

  useEffect(() => {
    if (!vantaEffect) {
      setVantaEffect(
        BIRDS({
          el: vantaRef.current,
          THREE, // VERY IMPORTANT
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
        })
      );
    }

    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  return (
    <div
      ref={vantaRef}
      style={{
        width: "100vw",
        height: "100vh",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      
      <form className="max-w-md mx-auto bg-0x7192f p-6 rounded-2xl shadow-2xl space-y-6">
  <h2 className="text-2xl font-bold text-center text-white-800">Contact Us</h2>

  <div>
    <label className="block text-white-700 font-semibold mb-1">Name:</label>
    <input
      type="text"
      name="name"
      className="w-full px-4 py-2 border border-white-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
      placeholder="Enter your name"
    />
  </div>

  <div>
    <label className="block text-white-700 font-semibold mb-1">Email:</label>
    <input
      type="email"
      name="email"
      className="w-full px-4 py-2 border border-white-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
      placeholder="Enter your email"
    />
  </div>

  <div>
    <label className="block text-white-700 font-semibold mb-1">Message:</label>
    <textarea
      name="message"
      rows="4"
      className="w-full px-4 py-2 border border-white-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
      placeholder="Type your message here..."
    ></textarea>
  </div>

  <div className="text-center">
    <button
      type="submit"
      className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition duration-200 shadow-md"
    >
      Send
    </button>
  </div>
</form>

    </div>
  );
};

export default Contact;


// import React from 'react'

// function Contact() {
//   return (
//     <div className="max-w-xl mx-auto p-6 bg-white rounded shadow mt-10">
//       <h1 className="text-3xl font-bold mb-4 text-center">Contact Us</h1>
//       <p className="mb-6 text-gray-700 text-center">
//         We'd love to hear from you! Please fill out the form below and we'll get back to you as soon as possible.
//       </p>
//       <form className="space-y-4" method='POST' action={"/contact"}>
//         <div>
//           <label className="block mb-1 font-medium" htmlFor="name">Name</label>
//           <input
//             className="w-full border border-gray-300 rounded px-3 py-2"
//             type="text"
//             id="name"
//             name="name"
//             placeholder="Your Name"
//             required
//           />
//         </div>
//         <div>
//           <label className="block mb-1 font-medium" htmlFor="email">Email</label>
//           <input
//             className="w-full border border-gray-300 rounded px-3 py-2"
//             type="email"
//             id="email"
//             name="email"
//             placeholder="you@example.com"
//             required
//           />
//         </div>
//         <div>
//           <label className="block mb-1 font-medium" htmlFor="message">Message</label>
//           <textarea
//             className="w-full border border-gray-300 rounded px-3 py-2"
//             id="message"
//             name="message"
//             rows="4"
//             placeholder="Your message"
//             required
//           />
//         </div>
//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
//         >
//           Send Message
//         </button>
//       </form>
//     </div>
//   )
// }

// export default Contact

