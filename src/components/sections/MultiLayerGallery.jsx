import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

const MultiLayerGallery = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const l1y = useTransform(scrollYProgress, [0, 1], ["-20%", "40%"]);
  const l2y = useTransform(scrollYProgress, [0, 1], ["50%", "-30%"]);
  const l3y = useTransform(scrollYProgress, [0, 1], ["-10%", "20%"]);
  const l4y = useTransform(scrollYProgress, [0, 1], ["30%", "-50%"]);
  const l5y = useTransform(scrollYProgress, [0, 1], ["0%", "0%"]); 
  const l5s = useTransform(scrollYProgress, [0.3, 0.7], [0.8, 1.2]);
  const l6y = useTransform(scrollYProgress, [0, 1], ["-40%", "10%"]);
  const l7y = useTransform(scrollYProgress, [0, 1], ["60%", "-20%"]);
  const l8y = useTransform(scrollYProgress, [0, 1], ["-30%", "50%"]);
  const l9y = useTransform(scrollYProgress, [0, 1], ["40%", "-40%"]);

  const itemRefs = useRef([]);

  useEffect(() => {
    const itemsData = Array.from({ length: 9 }).map(() => {
      const fixedSpeed = 0.8;
      const randomAngle = Math.random() * Math.PI * 2;
      return {
        x: (Math.random() - 0.5) * 100,
        y: (Math.random() - 0.5) * 100,
        vx: Math.cos(randomAngle) * fixedSpeed,
        vy: Math.sin(randomAngle) * fixedSpeed,
        rot: Math.random() * 360,
        rotV: (Math.random() - 0.5) * 0.1
      };
    });

    const BOUND_X = 250; 
    const BOUND_Y = 250;
    let animationFrameId;

    const renderLoop = () => {
      itemsData.forEach((data, index) => {
        data.x += data.vx;
        data.y += data.vy;
        data.rot += data.rotV;

        if (data.x > BOUND_X || data.x < -BOUND_X) {
          data.vx *= -1;
          data.x = data.x > BOUND_X ? BOUND_X : -BOUND_X;
        }
        if (data.y > BOUND_Y || data.y < -BOUND_Y) {
          data.vy *= -1;
          data.y = data.y > BOUND_Y ? BOUND_Y : -BOUND_Y;
        }

        const element = itemRefs.current[index];
        if (element) {
          element.style.transform = `translate3d(${data.x}px, ${data.y}px, 0) rotate(${data.rot}deg)`;
        }
      });
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    renderLoop();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <section ref={containerRef} className="snap-section w-full min-h-screen bg-bg-offwhite flex items-center justify-center relative overflow-hidden py-32">
      
      <div className="absolute w-full h-[120vh] max-w-[1600px] mx-auto pointer-events-none">
        {/* Layer 1 */}
        <motion.div style={{ y: l1y }} className="absolute left-[5%] top-[10%] w-[25vw] max-w-[300px] aspect-[4/5] z-10 pointer-events-auto">
          <div ref={el => itemRefs.current[0] = el} className="w-full h-full shape-organic-1 overflow-hidden pure-shadow bg-gray-200 transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(14,165,233,0.5)]">
            <img src="/assets/esport-01.png" className="w-full h-full object-cover scale-125" alt="갤러리 1" />
          </div>
        </motion.div>
        {/* Layer 2 */}
        <motion.div style={{ y: l2y }} className="absolute left-[20%] top-[40%] w-[30vw] max-w-[400px] aspect-video z-20 pointer-events-auto hover:z-[60]">
          <div ref={el => itemRefs.current[1] = el} className="w-full h-full shape-organic-2 overflow-hidden pure-shadow bg-gray-200 transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(14,165,233,0.5)]">
            <img src="/assets/esport-02.png" className="w-full h-full object-cover scale-125" alt="갤러리 2" />
          </div>
        </motion.div>
        {/* Layer 3 */}
        <motion.div style={{ y: l3y }} className="absolute left-[5%] bottom-[15%] w-[18vw] max-w-[250px] aspect-square z-30 pointer-events-auto">
          <div ref={el => itemRefs.current[2] = el} className="w-full h-full shape-organic-3 overflow-hidden pure-shadow bg-gray-200 transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(14,165,233,0.5)]">
            <img src="/assets/esport-03.png" className="w-full h-full object-cover scale-125" alt="갤러리 3" />
          </div>
        </motion.div>
        {/* Layer 4 */}
        <motion.div style={{ y: l4y }} className="absolute right-[25%] top-[15%] w-[22vw] max-w-[280px] aspect-[3/4] z-20 pointer-events-auto">
          <div ref={el => itemRefs.current[3] = el} className="w-full h-full shape-organic-1 overflow-hidden pure-shadow bg-gray-200 transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(14,165,233,0.5)]">
            <img src="/assets/esport-04.png" className="w-full h-full object-cover scale-125" alt="갤러리 4" />
          </div>
        </motion.div>
        {/* Layer 5 (Center Focus) */}
        <motion.div style={{ y: l5y, scale: l5s }} className="absolute left-[40%] top-[30%] w-[35vw] max-w-[450px] aspect-square z-50 pointer-events-auto hover:z-[60]">
          <div ref={el => itemRefs.current[4] = el} className="w-full h-full shape-organic-2 overflow-hidden pure-shadow border-4 border-white transition-shadow duration-300 hover:shadow-[0_0_60px_rgba(14,165,233,0.8)]">
            <img src="/assets/adaptive_controllers.png" className="w-full h-full object-cover scale-125" alt="갤러리 5" />
          </div>
        </motion.div>
        {/* Layer 6 */}
        <motion.div style={{ y: l6y }} className="absolute right-[5%] top-[5%] w-[20vw] max-w-[260px] aspect-square z-10 pointer-events-auto">
          <div ref={el => itemRefs.current[5] = el} className="w-full h-full shape-organic-3 overflow-hidden pure-shadow bg-gray-200 transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(14,165,233,0.5)]">
            <img src="/assets/esports_registration.png" className="w-full h-full object-cover scale-125" alt="갤러리 6" />
          </div>
        </motion.div>
        {/* Layer 7 */}
        <motion.div style={{ y: l7y }} className="absolute right-[10%] bottom-[30%] w-[28vw] max-w-[350px] aspect-video z-40 pointer-events-auto hover:z-[60]">
          <div ref={el => itemRefs.current[6] = el} className="w-full h-full shape-organic-1 overflow-hidden pure-shadow bg-gray-200 transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(14,165,233,0.5)]">
            <img src="/assets/esport-01.png" className="w-full h-full object-cover scale-125 filter grayscale hover:grayscale-0 transition-all duration-700" alt="갤러리 7" />
          </div>
        </motion.div>
        {/* Layer 8 */}
        <motion.div style={{ y: l8y }} className="absolute right-[30%] bottom-[5%] w-[25vw] max-w-[320px] aspect-[4/5] z-30 pointer-events-auto hover:z-[60]">
          <div ref={el => itemRefs.current[7] = el} className="w-full h-full shape-organic-2 overflow-hidden pure-shadow bg-gray-200 transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(14,165,233,0.5)]">
            <img src="/assets/esport-02.png" className="w-full h-full object-cover scale-125" alt="갤러리 8" />
          </div>
        </motion.div>
        {/* Layer 9 */}
        <motion.div style={{ y: l9y }} className="absolute left-[30%] bottom-[5%] w-[20vw] max-w-[250px] aspect-video z-10 pointer-events-auto hover:z-[60]">
          <div ref={el => itemRefs.current[8] = el} className="w-full h-full shape-organic-3 overflow-hidden pure-shadow bg-gray-200 transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(14,165,233,0.5)]">
            <img src="/assets/esport-03.png" className="w-full h-full object-cover scale-125 filter hue-rotate-15 hover:hue-rotate-0 transition-all duration-700" alt="갤러리 9" />
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-12 z-[70] flex flex-col group pointer-events-auto">
        <span className="text-sm font-bold text-gray-500 uppercase tracking-[0.2em] mb-1 group-hover:text-brand-light transition-colors duration-300 font-sans">
          Moments
        </span>
        <Link 
          to="/gallery"
          className="group flex items-center gap-4 cursor-pointer"
        >
          <span className="text-3xl md:text-5xl font-extrabold text-brand-dark tracking-tight transition-colors duration-300 group-hover:text-brand-light text-display-tight">
            빛나는 영광의 순간들
          </span>
          <div className="w-12 h-12 rounded-full border-2 border-brand-dark flex items-center justify-center transition-all duration-300 group-hover:border-brand-light group-hover:bg-brand-light group-hover:text-white">
            <svg 
              className="w-6 h-6 transform transition-transform duration-300 group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </Link>
      </div>

    </section>
  );
};

export default MultiLayerGallery;
