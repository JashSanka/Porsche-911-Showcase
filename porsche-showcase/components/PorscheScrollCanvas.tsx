"use client";

import { useRef, useEffect, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface PorscheScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
}

export default function PorscheScrollCanvas({ scrollYProgress }: PorscheScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);
    const totalFrames = 160;

    useEffect(() => {
        let loadedCount = 0;
        const imgArray: HTMLImageElement[] = [];

        for (let i = 1; i <= totalFrames; i++) {
            const img = new Image();
            img.src = `/images/porsche-911-sequence/${i}.jpg`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === totalFrames) {
                    setLoaded(true);
                }
            };
            imgArray.push(img);
        }
        setImages(imgArray);
    }, []);

    const drawFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];

        // Handle High DPI scaling
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.scale(dpr, dpr);

        const canvasRatio = window.innerWidth / window.innerHeight;
        const imgRatio = img.width / img.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            drawHeight = window.innerHeight;
            drawWidth = img.width * (window.innerHeight / img.height);
            offsetX = (window.innerWidth - drawWidth) / 2;
            offsetY = 0;
        } else {
            drawWidth = window.innerWidth;
            drawHeight = img.height * (window.innerWidth / img.width);
            offsetX = 0;
            offsetY = (window.innerHeight - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!loaded) return;
        const frameIndex = Math.min(
            totalFrames - 1,
            Math.floor(latest * totalFrames)
        );
        requestAnimationFrame(() => drawFrame(frameIndex));
    });

    // Initial draw when loaded
    useEffect(() => {
        if (loaded) {
            drawFrame(0);
        }
    }, [loaded]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full object-contain pointer-events-none z-0"
        />
    );
}
