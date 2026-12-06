"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import nailsPreview from "@/assets/nails.png";
import { projectMedia } from "@/data/project-media";

export default function ProjectCarousel({
  project,
  index,
  featuredLabel,
}: {
  project: { name: string; mark: string; category: string; featured?: boolean };
  index: number;
  featuredLabel: string;
}) {
  const images = projectMedia[project.name] ?? [];
  const [active, setActive] = useState(0);
  const change = (direction: number) =>
    setActive(
      (current) => (current + direction + images.length) % images.length,
    );

  // Imagem do Nails é importada pelo próprio Next.js para garantir que
  // o arquivo seja incluído no build, sem depender de uma URL do GitHub.
  const imageSrc =
    project.name === "Nails by Samara"
      ? nailsPreview.src
      : `https://raw.githubusercontent.com/DevDonov4n/Donovan-Bueno-Port/feature/portfolio-nextjs-v2/src/assets/${encodeURIComponent(images[active] ?? "")}`;

  return (
    <div className="project-carousel">
      {images.length > 0 ? (
        <img
          className="project-carousel-image"
          src={imageSrc}
          alt={`Prévia ${active + 1} de ${project.name}`}
          loading="lazy"
        />
      ) : (
        <div className="project-visual project-visual-fallback">
          <div className="project-visual-grid" />
          <span className="project-mark">{project.mark}</span>
        </div>
      )}
      <span className="project-category">{project.category}</span>
      {project.featured && (
        <span className="featured-label">{featuredLabel}</span>
      )}

      {images.length > 1 && (
        <>
          <button
            type="button"
            className="project-carousel-arrow prev"
            onClick={() => change(-1)}
            aria-label={`Imagem anterior de ${project.name}`}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="project-carousel-arrow next"
            onClick={() => change(1)}
            aria-label={`Próxima imagem de ${project.name}`}
          >
            <ChevronRight size={18} />
          </button>
          <div
            className="project-carousel-dots"
            aria-label="Navegação das imagens"
          >
            {images.map((image, dotIndex) => (
              <button
                key={image}
                type="button"
                className={dotIndex === active ? "active" : ""}
                onClick={() => setActive(dotIndex)}
                aria-label={`Mostrar imagem ${dotIndex + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
