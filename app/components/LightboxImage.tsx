"use client";
import Image from "next/image";
import { useState, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import Lightbox from "./Lightbox";

export default function LightboxImage({
  src,
  alt,
  fill = false,
  width,
  height,
  className,
  unoptimized = true,
  style,
  wrapStyle,
}: {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  unoptimized?: boolean;
  style?: React.CSSProperties;
  wrapStyle?: React.CSSProperties;
}) {
  const [open, setOpen] = useState(false);
  const closedAtRef = useRef<number>(0);

  function handleOpen() {
    if (Date.now() - closedAtRef.current < 300) return;
    setOpen(true);
  }

  function handleClose() {
    closedAtRef.current = Date.now();
    setOpen(false);
  }

  return (
    <>
      {fill ? (
        <>
          <Image src={src} alt={alt} fill unoptimized={unoptimized} className={className} style={style} />
          <button
            onClick={handleOpen}
            aria-label="View full size"
            style={{ position: "absolute", inset: 0, cursor: "zoom-in", background: "transparent", border: "none" }}
          />
        </>
      ) : (
        <button
          onClick={handleOpen}
          style={{ cursor: "zoom-in", display: "block", padding: 0, border: "none", background: "none", ...wrapStyle }}
        >
          <Image src={src} alt={alt} width={width!} height={height!} unoptimized={unoptimized} className={className} style={style} />
        </button>
      )}
      <AnimatePresence>
        {open && <Lightbox src={src} alt={alt} onClose={handleClose} />}
      </AnimatePresence>
    </>
  );
}
