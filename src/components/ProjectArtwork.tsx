import React from 'react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectArtworkProps {
  project: ProjectItem;
}

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({ project }) => {
  const { bg, accent, secondary, ink } = project.palette;

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ backgroundColor: bg }}
    >
      {/* Subtle editorial grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: `linear-gradient(to right, ${ink} 1px, transparent 1px), linear-gradient(to bottom, ${ink} 1px, transparent 1px)`,
          backgroundSize: '36px 36px',
        }}
      />

      {project.artworkType === 'khatwa' && (
        <svg viewBox="0 0 460 280" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          {/* Concentric goal horizons */}
          <circle cx="345" cy="140" r="105" stroke={secondary} strokeOpacity="0.25" strokeWidth="2" fill="none" />
          <circle cx="345" cy="140" r="72" stroke={accent} strokeOpacity="0.55" strokeWidth="3" fill="none" />
          <circle cx="345" cy="140" r="38" fill={accent} />
          <circle cx="345" cy="140" r="14" fill={bg} />

          {/* Hierarchical cascade bars */}
          <rect x="34" y="42" width="132" height="26" rx="13" fill={secondary} fillOpacity="0.18" stroke={secondary} strokeWidth="1.5" />
          <text x="50" y="59" fill={secondary} fontSize="11" fontWeight="700" fontFamily="monospace">
            MULTI-HORIZON PWA
          </text>

          <rect x="34" y="106" width="150" height="12" rx="6" fill={ink} fillOpacity="0.9" />
          <rect x="34" y="128" width="118" height="12" rx="6" fill={accent} />
          <rect x="34" y="150" width="88" height="12" rx="6" fill={secondary} />

          <text
            x="34"
            y="236"
            fill={ink}
            fontSize="42"
            fontWeight="800"
            letterSpacing="-1.5"
            fontFamily="sans-serif"
          >
            KHATWA
          </text>
        </svg>
      )}

      {project.artworkType === 'portfolio' && (
        <svg viewBox="0 0 460 280" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <rect
            x="34"
            y="36"
            width="392"
            height="208"
            rx="22"
            stroke={ink}
            strokeOpacity="0.22"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="355" cy="115" r="56" fill={accent} fillOpacity="0.9" />
          <circle cx="315" cy="168" r="38" fill={secondary} fillOpacity="0.35" />

          <rect x="58" y="62" width="108" height="24" rx="12" fill={ink} />
          <text x="74" y="78" fill={bg} fontSize="10.5" fontWeight="700" fontFamily="monospace">
            VERCEL LIVE
          </text>

          <text
            x="58"
            y="186"
            fill={ink}
            fontSize="48"
            fontWeight="800"
            letterSpacing="-2"
            fontFamily="sans-serif"
          >
            MAF
          </text>
          <circle cx="174" cy="180" r="7" fill={accent} />

          <text
            x="58"
            y="218"
            fill={ink}
            fillOpacity="0.65"
            fontSize="12"
            fontFamily="monospace"
          >
            REACT · TYPESCRIPT · TAILWIND
          </text>
        </svg>
      )}
    </div>
  );
};
