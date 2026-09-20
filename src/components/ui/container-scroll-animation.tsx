"use client";
import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";

export const ContainerScroll = ({
  titleComponent,
  children,
}: {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const rotate = useTransform(scrollYProgress, [0, 0.8], [18, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.8], isMobile ? [0.8, 0.95] : [1.05, 1]);
  const translate = useTransform(scrollYProgress, [0, 0.8], [0, -40]);

  return (
    <div
      className="h-[55rem] md:h-[75rem] flex items-center justify-center relative p-2 md:p-12 overflow-hidden"
      ref={containerRef}
    >
      <div
        className="py-10 md:py-24 w-full relative"
        style={{
          perspective: "1200px",
        }}
      >
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
};

export const Header = ({ translate, titleComponent }: { translate: MotionValue<number>; titleComponent: React.ReactNode }) => {
  return (
    <motion.div
      style={{
        translateY: translate,
      }}
      className="max-w-5xl mx-auto text-center px-4 mb-4"
    >
      {titleComponent}
    </motion.div>
  );
};

export const Card = ({
  rotate,
  scale,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  translate: MotionValue<number>;
  children: React.ReactNode;
}) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        boxShadow:
          "0 0 50px -10px rgba(16, 185, 129, 0.15), 0 20px 40px -15px rgba(0, 0, 0, 0.5)",
      }}
      className="max-w-6xl -mt-6 md:-mt-10 mx-auto h-[26rem] sm:h-[32rem] md:h-[44rem] w-full border border-neutral-700/60 p-2 md:p-4 bg-gradient-to-b from-neutral-800/90 to-neutral-900/90 backdrop-blur-xl rounded-[28px] shadow-2xl transition-all"
    >
      <div className="h-full w-full overflow-hidden rounded-2xl bg-neutral-950 border border-neutral-800">
        {children}
      </div>
    </motion.div>
  );
};
