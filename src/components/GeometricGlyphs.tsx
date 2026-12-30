import React from "react";

export type ShapeType =
  | "square"
  | "arch"
  | "triangle"
  | "circle"
  | "quarter"
  | "diamond";

interface GeometricGlyphProps {
  shape: ShapeType;
  color?: string;
  size?: number;
  className?: string;
}

/**
 * Crisp Bauhaus geometric primitives matching the editorial accent language.
 */
export function GeometricGlyph({
  shape,
  color = "currentColor",
  size = 14,
  className = "",
}: GeometricGlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {shape === "square" && <rect x="1" y="1" width="14" height="14" fill={color} />}
      {shape === "circle" && <circle cx="8" cy="8" r="7" fill={color} />}
      {shape === "triangle" && (
        <path d="M1 15L1 1L15 15H1Z" fill={color} />
      )}
      {shape === "arch" && (
        <path d="M1 15V8C1 4.13401 4.13401 1 8 1C11.866 1 15 4.13401 15 8V15H1Z" fill={color} />
      )}
      {shape === "quarter" && (
        <path d="M1 15V1C8.73199 1 15 7.26801 15 15H1Z" fill={color} />
      )}
      {shape === "diamond" && (
        <path d="M8 0.5L15.5 8L8 15.5L0.5 8L8 0.5Z" fill={color} />
      )}
    </svg>
  );
}

/**
 * Ekta Sengupta's 4-glyph geometric signature mark:
 * Blue square, Vermilion arch, Marigold triangle, Ink circle.
 */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-[3px] ${className}`}
      aria-hidden="true"
    >
      <GeometricGlyph shape="square" color="#0a2fff" size={14} />
      <GeometricGlyph shape="arch" color="#ff3b14" size={14} />
      <GeometricGlyph shape="triangle" color="#ffb703" size={14} />
      <GeometricGlyph shape="circle" color="#0e0e0e" size={14} />
    </span>
  );
}
