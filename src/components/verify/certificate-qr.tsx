"use client";

import React, { useMemo } from "react";
import { generateQrMatrix } from "@/lib/qr";

interface CertificateQrProps {
  value: string;
  className?: string;
}

export function CertificateQr({ value, className = "" }: CertificateQrProps) {
  const matrix = useMemo(() => generateQrMatrix(value), [value]);
  const size = matrix.length;
  const quiet = 2;
  const total = size + quiet * 2;

  return (
    <svg
      viewBox={`0 0 ${total} ${total}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={`QR code linking to ${value}`}
      className={className}
    >
      <rect width={total} height={total} fill="#FFFFFF" />
      {matrix.map((row, r) =>
        row.map((dark, c) =>
          dark ? (
            <rect
              key={`${r}-${c}`}
              x={c + quiet}
              y={r + quiet}
              width={1}
              height={1}
              fill="#222222"
            />
          ) : null
        )
      )}
    </svg>
  );
}
