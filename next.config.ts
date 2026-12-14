import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // El sector de agencias de marketing se reemplazó por clínicas privadas (2026-12-14).
  // Redirección permanente para no romper enlaces viejos ni lo que Google ya tenía guardado.
  async redirects() {
    return [
      {
        source: "/:lang(es|en|pt)/sectores/agencias-marketing",
        destination: "/:lang/sectores/clinicas-privadas",
        permanent: true,
      },
      {
        source: "/sectores/agencias-marketing",
        destination: "/sectores/clinicas-privadas",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
