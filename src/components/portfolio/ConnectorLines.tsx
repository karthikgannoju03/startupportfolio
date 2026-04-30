import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

type PacketPosition = { x: number; y: number; visible: boolean };

type ConnectorLinesProps = {
  hoveredIndex: number | null;
  reducedMotion: boolean;
};

const LINE_DELAYS = [0, 140, 280, 420, 560];
const LOOP_MS = 2600;
const START_X = 414;
const START_Y = 350;

const desktopPaths = [
  "M414,350 C470,350 510,124 620,124",
  "M414,350 C494,350 528,236 620,236",
  "M414,350 C512,350 566,350 620,350",
  "M414,350 C494,350 528,464 620,464",
  "M414,350 C470,350 510,576 620,576",
];

const tabletPaths = [
  "M350,320 C400,320 446,126 548,126",
  "M350,320 C424,320 460,220 548,220",
  "M350,320 C446,320 500,320 548,320",
  "M350,320 C424,320 460,420 548,420",
  "M350,320 C400,320 446,520 548,520",
];

export function ConnectorLines({ hoveredIndex, reducedMotion }: ConnectorLinesProps) {
  const desktopRefs = useRef<Array<SVGPathElement | null>>([]);
  const [packets, setPackets] = useState<PacketPosition[]>(
    Array.from({ length: desktopPaths.length }, () => ({ x: START_X, y: START_Y, visible: false })),
  );

  const packetSpeed = useMemo(
    () =>
      desktopPaths.map((_, idx) => {
        if (hoveredIndex === idx) return 2.1;
        if (hoveredIndex === null) return 1;
        return 0.75;
      }),
    [hoveredIndex],
  );

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;

    const tick = (timestamp: number) => {
      const next = desktopRefs.current.map((path, idx) => {

        if (!path) return { x: START_X, y: START_Y, visible: false };

        const adjustedTime = timestamp * packetSpeed[idx];
        const delayed = adjustedTime - LINE_DELAYS[idx];
        if (delayed < 0) return { x: START_X, y: START_Y, visible: false };

        const progress = ((delayed % LOOP_MS) + LOOP_MS) % LOOP_MS;
        const ratio = progress / LOOP_MS;
        const point = path.getPointAtLength(path.getTotalLength() * ratio);
        return { x: point.x, y: point.y, visible: true };
      });

      setPackets(next);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [packetSpeed, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-0 hidden md:block" aria-hidden="true">
      <svg className="hidden h-full w-full lg:block" viewBox="0 0 1200 700" preserveAspectRatio="none">
        <defs>
          <marker id="skill-arrowhead" markerWidth="8" markerHeight="8" refX="6.5" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="rgba(74, 222, 128, 0.85)" />
          </marker>
        </defs>

        <motion.path
          d="M330,350 L414,350"
          fill="none"
          stroke="rgba(74, 222, 128, 0.58)"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        />
        {desktopPaths.map((path, idx) => (
          <motion.path
            key={path}
            ref={(node) => {
              desktopRefs.current[idx] = node;
            }}
            d={path}
            fill="none"
            stroke={hoveredIndex === idx ? "rgba(74, 222, 128, 0.95)" : "rgba(74, 222, 128, 0.62)"}
            strokeWidth={hoveredIndex === idx ? 2.5 : 2}
            markerEnd="url(#skill-arrowhead)"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: LINE_DELAYS[idx] / 1000 }}
          />
        ))}

        {packets.map((packet, idx) => (
          <circle
            key={`packet-${idx}`}
            cx={packet.x}
            cy={packet.y}
            r={hoveredIndex === idx ? 3.2 : 2.6}
            fill="rgba(134,239,172,0.92)"
            opacity={packet.visible ? 1 : 0}
            style={{
              filter: hoveredIndex === idx ? "drop-shadow(0 0 7px rgba(74,222,128,0.95))" : "none",
            }}
          />
        ))}
      </svg>

      <svg className="h-full w-full lg:hidden" viewBox="0 0 900 640" preserveAspectRatio="none">
        <motion.path
          d="M270,320 L350,320"
          fill="none"
          stroke="rgba(74, 222, 128, 0.5)"
          strokeWidth="1.8"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
        {tabletPaths.map((path, idx) => (
          <motion.path
            key={path}
            d={path}
            fill="none"
            stroke={hoveredIndex === idx ? "rgba(74, 222, 128, 0.84)" : "rgba(74, 222, 128, 0.45)"}
            strokeWidth={hoveredIndex === idx ? 2.4 : 1.8}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: idx * 0.08 }}
          />
        ))}
      </svg>
    </div>
  );
}
