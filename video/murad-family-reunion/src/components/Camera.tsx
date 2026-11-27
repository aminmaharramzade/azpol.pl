import React from "react";
import { AbsoluteFill } from "remotion";

/**
 * Virtual camera. `focusX/focusY` is the world point (px) that is placed at the frame
 * centre; `zoom` scales around it; `rotate` tilts (deg). Children are drawn in world px.
 */
export const Camera: React.FC<{
  focusX: number;
  focusY: number;
  zoom: number;
  rotate?: number;
  width?: number;
  height?: number;
  blur?: number;
  children: React.ReactNode;
}> = ({ focusX, focusY, zoom, rotate = 0, width = 1080, height = 1920, blur = 0, children }) => {
  const tx = 540 - focusX;
  const ty = 960 - focusY;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width,
          height,
          transformOrigin: `${focusX}px ${focusY}px`,
          transform: `translate(${tx}px, ${ty}px) scale(${zoom}) rotate(${rotate}deg)`,
          filter: blur ? `blur(${blur}px)` : undefined,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** Soft cinematic vignette + film grain-free warmth overlay. */
export const Vignette: React.FC<{ strength?: number; color?: string }> = ({ strength = 0.55, color = "0,0,0" }) => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background: `radial-gradient(ellipse 75% 60% at 50% 45%, rgba(${color},0) 55%, rgba(${color},${strength}) 100%)`,
    }}
  />
);

/** Light leak / colour grade overlay */
export const Grade: React.FC<{ warm?: number }> = ({ warm = 0.12 }) => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      mixBlendMode: "soft-light",
      background: `linear-gradient(160deg, rgba(255,170,90,${warm}) 0%, rgba(30,40,80,${warm * 0.8}) 100%)`,
    }}
  />
);
