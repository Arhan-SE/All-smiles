"use client";

import React, { useRef, useEffect, useState, useMemo } from "react";
import { useScroll, useTransform, motion, useSpring } from "framer-motion";

interface HeaderScrollAnimationProps {
  frameCount?: number;
  imagesPath?: string;
  className?: string;
  onThemeChange?: (theme: "dark" | "light") => void;
}

const HeaderScrollAnimation: React.FC<HeaderScrollAnimationProps> = ({
  frameCount = 120,
  imagesPath = "/images/Header Frames",
  className = "",
  onThemeChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Scroll progress 0 -> 1
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth scroll spring
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Preload Images
  useEffect(() => {
    let loadedCount = 0;
    const imgArray: HTMLImageElement[] = [];
    const promises: Promise<void>[] = [];

    for (let i = 1; i <= frameCount; i++) {
      const promise = new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.src = `${imagesPath}/${i}.jpg`; // Assumes 1.jpg, 2.jpg...
        img.onload = () => {
          loadedCount++;
          resolve();
        };
        img.onerror = () => {
          console.warn(`Failed to load frame ${i}`);
          resolve(); // Resolve anyway to avoid blocking
        };
        imgArray[i - 1] = img;
      });
      promises.push(promise);
    }

    Promise.all(promises).then(() => {
      setImages(imgArray);
      setIsLoading(false);
    });
  }, [frameCount, imagesPath]);

  // Canvas Rendering Logic
  useEffect(() => {
    if (isLoading || images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false }); // Optimize for no transparency
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      const progress = smoothProgress.get();
      // Map progress 0-1 to frame index
      const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(progress * (frameCount - 1))
      );

      const img = images[frameIndex];
      if (img) {
        // "Contain" scaling logic
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio < imgRatio) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgRatio;
          offsetX = 0;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          drawHeight = canvas.height;
          offsetX = (canvas.width - drawWidth) / 2;
          offsetY = 0;
        }

        ctx.fillStyle = "#0c2d48"; // Fallback background close to gradients
        ctx.fillRect(0, 0, canvas.width, canvas.height); // Clear
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }

      // Navbar Theme Sync Trigger
      if (onThemeChange) {
        // Example: Dark theme until 80%, then light
        if (progress > 0.8) {
          onThemeChange("light");
        } else {
          onThemeChange("dark");
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [isLoading, images, smoothProgress, frameCount, onThemeChange]);

  // Resize Handler
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize(); // Init
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Text Overlay Opacity
  const textOpacity = useTransform(smoothProgress, [0.75, 0.85], [0, 1]);
  const textY = useTransform(smoothProgress, [0.75, 0.85], [20, 0]);

  return (
    <div
      ref={containerRef}
      className={`relative h-[400vh] w-full ${className}`}
      style={
        {
          "--header-gradient": "linear-gradient(135deg, #1D4F91 0%, #0F766E 100%)",
        } as React.CSSProperties
      }
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[var(--header-gradient)]">
        {/* Loading State or Fallback */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center text-teal-200">
            <span className="animate-pulse">Loading Experience...</span>
          </div>
        )}

        <canvas
          ref={canvasRef}
          className="block h-full w-full object-contain"
          style={{ display: isLoading ? "none" : "block" }}
        />

        {/* Nano Teeth Overlay */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{
            opacity: textOpacity,
            y: textY,
          }}
        >
          <h1
            className="text-6xl md:text-9xl font-bold text-white tracking-tighter"
            style={{
              textShadow: "0 0 40px rgba(45, 212, 191, 0.6)",
              backdropFilter: "blur(2px)",
            }}
          >
            Nano Teeth
          </h1>
        </motion.div>
      </div>
    </div>
  );
};

export default HeaderScrollAnimation;
