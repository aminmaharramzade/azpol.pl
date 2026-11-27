import { Easing, interpolate } from "remotion";

export const BRAND = {
  navy: "#102C50",
  red: "#E32636",
  white: "#FFFFFF",
};

export const FONT = "'Inter', 'DejaVu Sans', sans-serif";
export const FONT_DISPLAY = "'Inter Display', 'Inter', sans-serif";

export const W = 1080;
export const H = 1920;

/** Safe area for Reels / TikTok / Shorts UI overlays (px in a 1080×1920 frame). */
export const SAFE = { top: 250, bottom: 350, left: 60, right: 140 };

export const ease = Easing.bezier(0.45, 0, 0.25, 1);

/** Piecewise keyframe interpolation: kf(frame, [[f0, v0], [f1, v1], ...]) */
export const kf = (frame: number, keys: [number, number][], easing = ease) => {
  const inputs = keys.map((k) => k[0]);
  const outputs = keys.map((k) => k[1]);
  if (keys.length === 1) return outputs[0];
  return interpolate(frame, inputs, outputs, {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

/** 0→1 between two frames (clamped, eased). */
export const prog = (frame: number, from: number, to: number, easing = ease) =>
  interpolate(frame, [from, to], [0, 1], {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const sec = (s: number, fps = 30) => Math.round(s * fps);
