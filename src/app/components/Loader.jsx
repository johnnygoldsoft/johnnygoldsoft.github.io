"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-stone-50 text-stone-900"
          >
            {/* Subtle Architectural Grid */}
            <div className="absolute inset-0 bg-architectural-grid opacity-40 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              {/* Architectural Monogram Box */}
              <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-stone-200 shadow-sm"
              >
                <span className="font-extrabold text-lg tracking-tight text-stone-900">
                  JG<span className="text-amber-500">.</span>
                </span>
              </motion.div>

              {/* Brand Title */}
              <div className="mt-5 flex flex-col items-center text-center">
                <span className="font-bold text-sm tracking-tight text-stone-900">
                  Johnny Gold Soft
                </span>
                {/* <span className="text-xs text-stone-500 font-medium mt-0.5">
                  Atelier digital, Lomé
                </span> */}
              </div>

              {/* Clean Progress Bar */}
              <div className="mt-5 w-40 h-[2px] rounded-full bg-stone-200 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  style={{ transformOrigin: "left" }}
                  className="h-full w-full bg-amber-500"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className={loading ? "opacity-0" : "opacity-100 transition-opacity duration-400"}>
        {children}
      </div>
    </>
  );
}
