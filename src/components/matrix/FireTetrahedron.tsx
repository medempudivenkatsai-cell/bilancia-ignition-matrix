/**
 * A line-art rendition of the fire tetrahedron (heat, fuel, oxygen, chain
 * reaction) — the standard fire-science teaching diagram referenced in the
 * source material's opening slide. This is an original geometric illustration
 * drawn for this application, not a reproduction of the source deck's image.
 */
export function FireTetrahedron({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 420"
      className={className}
      role="img"
      aria-label="Diagram of the fire tetrahedron: heat, fuel, oxygen, and chain reaction"
    >
      <g fill="none" strokeWidth="1.5">
        {/* Oxygen facet */}
        <path
          d="M240 40 L90 340 L240 300 Z"
          className="stroke-class-blue"
          fill="var(--class-blue-bg)"
          fillOpacity="0.6"
        />
        {/* Fuel facet */}
        <path
          d="M240 40 L390 340 L240 300 Z"
          className="stroke-ember"
          fill="var(--paper-dim)"
        />
        {/* Heat facet (center, front) */}
        <path
          d="M240 40 L240 300 L150 340 L330 340 Z"
          className="stroke-class-red"
          fill="var(--class-red-bg)"
          fillOpacity="0.55"
        />
        {/* Chain reaction base */}
        <path
          d="M90 340 L390 340 L330 380 L150 380 Z"
          className="stroke-graphite"
          fill="var(--paper)"
        />
      </g>

      <g
        fontFamily="var(--font-data)"
        fontSize="13"
        letterSpacing="0.08em"
        className="fill-ink"
      >
        <text x="240" y="130" textAnchor="middle">
          HEAT
        </text>
        <text x="120" y="240" textAnchor="middle">
          OXYGEN
        </text>
        <text x="360" y="240" textAnchor="middle">
          FUEL
        </text>
        <text x="240" y="365" textAnchor="middle">
          CHAIN REACTION
        </text>
      </g>

      {/* Flame accent above the apex */}
      <path
        d="M240 10 C 230 25, 224 34, 232 46 C 236 40, 240 40, 244 46 C 250 32, 246 22, 240 10 Z"
        className="fill-ember"
      />
    </svg>
  );
}
