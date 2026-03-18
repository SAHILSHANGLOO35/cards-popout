"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

type Card = {
  title: string;
  description: string;
  skeleton: React.ReactNode;
  className: string;
  config: {
    y: number;
    x: number;
    rotate: number;
    zIndex: number;
  };
};

export const Cards = () => {
  const cards = [
    {
      title: "Working Knowledge",
      description:
        "Good understanding of modern web technologies with the ability to build clean user interfaces",
      skeleton: (
        <div className="h-50 w-full rounded-lg bg-linear-to-r from-orange-600 to-orange-600/60"></div>
      ),
      className: "bg-orange-500 [&_h2]:text-white",
      config: {
        y: 60,
        x: 0,
        rotate: -15,
        zIndex: 2,
      },
    },
    {
      title: "Professional Experience",
      description:
        "Experience working on real projects and building practical web applications",
      skeleton: (
        <div className="h-50 w-full rounded-lg bg-linear-to-r from-neutral-300 to-neutral-300/60"></div>
      ),
      className: "bg-stone-200 [&_h2]:text-black [&_p]:text-black",
      config: {
        y: 100,
        x: 180,
        rotate: 10,
        zIndex: 1,
      },
    },
    {
      title: "Currently Learning",
      description:
        "Focused on learning new technologies and improving existing skills",
      skeleton: (
        <div className="h-50 w-full rounded-lg bg-linear-to-r from-blue-600 to-blue-600/60"></div>
      ),
      className: "bg-blue-500 [&_h2]:text-white",
      config: {
        y: 20,
        x: 360,
        rotate: -5,
        zIndex: 4,
      },
    },
    {
      title: "Tools & Platforms",
      description:
        "Commonly used tools and platforms that support daily development work",
      skeleton: (
        <div className="h-50 w-full rounded-lg bg-linear-to-r from-purple-600 to-purple-600/60"></div>
      ),
      className: "bg-purple-500 [&_h2]:text-white",
      config: {
        y: 120,
        x: 540,
        rotate: 12,
        zIndex: 5,
      },
    },
    {
      title: "Projects & Builds",
      description:
        "A collection of projects built to solve real problems and explore new ideas",
      skeleton: (
        <div className="h-50 w-full rounded-lg bg-linear-to-r from-rose-600 to-rose-600/60"></div>
      ),
      className: "bg-rose-500 [&_h2]:text-white",
      config: {
        y: 60,
        x: 720,
        rotate: -5,
        zIndex: 7,
      },
    },
  ];

  const [active, setActive] = useState<Card | null>(null);

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setActive(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  });

  const isAnyCardActive = () => {
    return active?.title;
  };

  const isCurrentActive = (card: Card) => {
    return active?.title === card.title;
  };

  return (
    <div ref={ref} className="max-w-5xl mx-auto w-full h-120 relative">
      {cards.map((card) => (
        <motion.div key={card.title}>
          <motion.button
            onClick={() =>
              setActive((prev) => (prev?.title === card.title ? null : card))
            }
            initial={{
              y: 250,
              x: 0,
              scale: 0,
              filter: "blur(10px)",
            }}
            animate={{
              y: isCurrentActive(card)
                ? 0
                : isAnyCardActive()
                  ? 400
                  : card.config.y,
              x: isCurrentActive(card)
                ? 320
                : isAnyCardActive()
                  ? card.config.x * 0.6 + 150
                  : card.config.x,
              rotate: isCurrentActive(card)
                ? 0
                : isAnyCardActive()
                  ? card.config.rotate * 0.4
                  : card.config.rotate,
              scale: isCurrentActive(card) ? 1 : isAnyCardActive() ? 0.7 : 1,
              width: isCurrentActive(card) ? 360 : 320,
              height: isCurrentActive(card) ? 500 : 400,
              filter: "blur(0px)",
            }}
            whileHover={{
              scale: isCurrentActive(card) ? 1 : isAnyCardActive() ? 0.7 : 1.05,
            }}
            style={{
              zIndex: active?.config.zIndex,
            }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15,
            }}
            className={cn(
              "w-80 p-8 absolute inset-0 rounded-2xl flex flex-col space-y-5 items-start overflow-hidden cursor-pointer",
              card.className,
            )}
          >
            {card.skeleton}
            <div>
              <motion.h2
                layoutId={card.title + "title"}
                className={cn(
                  "font-normal font-signika text-left",
                  isCurrentActive(card)
                    ? "text-[36px] leading-9"
                    : "text-[28px] ",
                )}
              >
                {card.title}
              </motion.h2>
              <AnimatePresence mode="popLayout">
                {isCurrentActive(card) && (
                  <motion.p
                    layoutId={card.title + "description"}
                    initial={{ opacity: 0, x: 20, y: 20, height: 0 }}
                    animate={{ opacity: 1, x: 0, y: 0, height: 100 }}
                    exit={{ opacity: 0, x: 40, y: 40, height: 0 }}
                    className="text-white/80 text-md mt-2 font-signika font-thin text-left"
                  >
                    {active?.description}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.button>
        </motion.div>
      ))}
    </div>
  );
};
