"use client"

import MaskedVideoHero from "@/app/component/MaskedVideoHero";
import { useEffect, useRef } from "react";
import * as rebound from "rebound";


export default function Home() {
  const circleRef = useRef<HTMLElement | null>(null);
  const springSystemRef = useRef<rebound.SpringSystem | null>(null);
  const springXRef = useRef<rebound.Spring | null>(null);
  const springYRef = useRef<rebound.Spring | null>(null);

  useEffect(() => {
    springSystemRef.current = new rebound.SpringSystem();
    springXRef.current = springSystemRef.current.createSpring(100, 10);
    springYRef.current = springSystemRef.current.createSpring(100, 10);

    const springX = springXRef.current;
    const springY = springYRef.current;

    const updatePosition = () => {
      if (circleRef.current) {
        const x = springX.getCurrentValue();
        const y = springY.getCurrentValue();
        circleRef.current.style.transform = `translate3d(${x}px, ${y}px, 0px)`;
      }
      requestAnimationFrame(updatePosition);
    };

    requestAnimationFrame(updatePosition);

    return () => {
      springSystemRef.current?.removeAllListeners();
      springSystemRef.current = null;
    };
  }, []);

  const moveTo = (x: number, y: number) => {
    if (springXRef.current && springYRef.current) {
      springXRef.current.setEndValue(x);
      springYRef.current.setEndValue(y);
    }
  };

  useEffect(() => {
    const el = document.querySelector('.circle') as HTMLElement | null
    if (el) {
      circleRef.current = el;
    }

    const mouseMoveEvent = (e: MouseEvent) => {
      moveTo(e.clientX, e.clientY);
    };
    const touchMoveEvent = (e: TouchEvent) => {
      moveTo(e.touches[0].clientX, e.touches[0].clientY);
    };

    document.addEventListener('mousemove', mouseMoveEvent);
    document.addEventListener('touchmove', touchMoveEvent);

    return () => {
      document.removeEventListener('mousemove', mouseMoveEvent);
      document.removeEventListener('touchmove', touchMoveEvent);
    };
  }, []);
  return (
    <>
      <section id="canvas">
        <div className="circle">
          <div className="cursor-inner">
          </div>
        </div>
      </section>
      <MaskedVideoHero />
    </>
  );
}
