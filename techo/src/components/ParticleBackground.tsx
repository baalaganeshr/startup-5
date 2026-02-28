"use client";

import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

export default function ParticleBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: false,
      fpsLimit: 60,
      particles: {
        number: {
          value: 120,
          density: { enable: true, width: 1920, height: 1080 },
        },
        color: { value: ["#00b4d8", "#0ef6cc", "#7c3aed", "#38bdf8"] },
        shape: { type: "circle" },
        opacity: {
          value: { min: 0.05, max: 0.4 },
          animation: { enable: true, speed: 0.3, sync: false },
        },
        size: {
          value: { min: 0.5, max: 2.5 },
          animation: { enable: true, speed: 1.5, sync: false },
        },
        links: {
          enable: true,
          distance: 130,
          color: "#00b4d8",
          opacity: 0.12,
          width: 0.8,
          triangles: {
            enable: true,
            color: "#00b4d8",
            opacity: 0.02,
          },
        },
        move: {
          enable: true,
          speed: 0.6,
          direction: "none",
          random: true,
          straight: false,
          outModes: { default: "bounce" },
          attract: {
            enable: true,
            rotateX: 600,
            rotateY: 1200,
          },
        },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: "grab" },
          onClick: { enable: true, mode: "push" },
        },
        modes: {
          grab: {
            distance: 180,
            links: {
              opacity: 0.35,
              color: "#0ef6cc",
            },
          },
          push: { quantity: 3 },
        },
      },
      detectRetina: true,
    }),
    []
  );

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      className="absolute inset-0 -z-10"
      options={options}
    />
  );
}
