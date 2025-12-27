import React, { useEffect, useRef, useState } from 'react';
import NET from 'vanta/dist/vanta.net.min';
import * as THREE from 'three';

function About() {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);

  useEffect(() => {
    if (!vantaEffect) {
      setVantaEffect(
        NET({
          el: vantaRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          color: 0xf7085c,
          backgroundColor: 0x1b1a1c,
          scaleMobile: 1.0,
          points: 12.0,
          maxDistance: 28.0,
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
  style={{ height: '100vh', width: '100%', position: 'relative' }}
>
  <div className="absolute inset-0 flex items-center justify-center px-6 overflow-y-auto py-10 pt-104">

        <div className="max-w-4xl text-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-10  shadow-2xl">
          
          <h1 className="text-white text-4xl font-bold mb-4">
            About Us
          </h1>

          <p className="text-slate-200 text-lg leading-relaxed">
            We are passionate developers who love building modern, secure and
            performance-focused websites and applications. Our mission is simple —
            create digital experiences that are beautiful, fast and easy to use.
          </p>

          <h2 className="text-white text-2xl font-semibold mt-6 mb-2">
            What We Do
          </h2>

          <ul className="text-slate-200 text-left mx-auto max-w-2xl space-y-2 list-disc list-inside">
            <li>Custom websites & dashboards</li>
            <li>Portfolio and personal branding websites</li>
            <li>Authentication systems (Login / Signup / JWT)</li>
            <li>Interactive UI with animations and 3D effects</li>
            <li>API integration and backend connectivity</li>
            <li>Responsive design for all devices</li>
          </ul>

          <h2 className="text-white text-2xl font-semibold mt-6 mb-2">
            Our Goal
          </h2>

          <p className="text-slate-200 leading-relaxed">
            Our goal is not just to create websites — but to build powerful tools
            that help businesses grow, students learn, and developers improve
            their skills day by day.
          </p>

          <h2 className="text-white text-2xl font-semibold mt-6 mb-2">
            Why Choose Us?
          </h2>

          <ul className="text-slate-200 text-left mx-auto max-w-2xl space-y-2 list-disc list-inside">
            <li>Clean and professional UI design</li>
            <li>Fast loading and SEO friendly</li>
            <li>Clear code structure — easy to understand</li>
            <li>Focus on real-world problem solving</li>
            <li>Always improving and learning new technology</li>
          </ul>

          <p className="text-slate-300 mt-6 italic">
            “We believe great design + great code = great experience.” 🚀
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
