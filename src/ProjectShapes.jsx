import React from "react";

const SHAPE_DEFS = {
  brain: {
    code: "NEURO",
    // Content bounds in SVG units: left, top, right, bottom.
    bounds: [62, 72, 352, 286],
    path: `M119 17 C136 -14 175 -21 202 -2
      C230 -24 269 -13 285 14 Q343 1 361 68
      C413 87 423 170 393 206
      C407 262 370 323 307 318 Q283 320 266 310
      C247 332 251 350 251 366 C251 387 225 389 222 369
      Q218 335 187 311 C147 309 104 342 68 298
      C21 303 -12 257 3 199 C-16 150 3 89 43 73
      Q50 8 119 17 Z`,
    renderMotif: (accent) => (
      <g stroke={accent} strokeWidth="3.6" strokeLinecap="round" fill="none" opacity=".36">
        <path d="M119 17 Q107 36 121 46 M202 -2 Q193 7 191 16
          M285 14 Q299 34 280 47 M361 68 Q368 96 342 98
          M43 73 Q40 88 48 97 M155 44 Q184 59 199 32
          M228 60 Q246 35 264 49 M3 199 Q24 213 39 191
          M393 206 Q371 205 368 180 M68 298 Q54 288 48 266
          M187 311 Q170 307 165 299 M266 310 Q251 306 249 295
          M206 322 Q225 329 251 318" />
        <path d="M26 156 Q25 125 46 121 M366 259 Q383 243 377 225
          M82 62 Q87 43 99 43 M304 38 Q325 42 328 60" strokeWidth="3" />
      </g>
    ),
  },
  "tiger-fruit": {
    code: "TIGER FRUIT",
    bounds: [63, 92, 345, 290],
    path: `M44 99 L42 73 Q40 49 62 47 L98 42 L104 1
      Q106 -8 117 -2 L169 37 L193 36 L184 15 L161 3 L187 3
      L203 -24 L209 0 L229 2 L213 15 L218 36 L246 37
      L296 -3 Q305 -9 307 3 L314 45 L351 55 Q367 58 367 77
      L367 108 L410 66 L390 129 L420 112 L393 205 L415 192
      L368 278 L360 330 Q357 344 341 345 L77 354
      L45 377 L49 357 C-22 349 -35 252 29 244 L-9 194
      L13 198 L-14 113 L20 133 L-8 72 Z`,
    renderMotif: (accent) => (
      <g stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.65">
        {/* Top crown horizon & tiger ear folds */}
        <path d="M53 63 L197 47 L356 68 L337 90 H70 Z" fill={accent} fillOpacity="0.08" opacity="0.5" />
        <path d="M105 62 L116 30 L131 49 L133 39 L155 73 Z M256 73 L281 39 L282 51 L298 29 L305 69 Z" opacity="0.55" />
        <path d="M171 58 L205 94 L237 58 L208 66 Z" fill={accent} fillOpacity="0.2" opacity="0.65" />
        {/* Top lightning-star stem */}
        <path d="M197 61 Q207 39 190 17 L163 4 L188 4 L203 -23 L209 0 L228 2 L212 15 Q225 44 207 62 Z" fill={accent} fillOpacity="0.14" opacity="0.7" />
        {/* Curled striped tail & flame tip */}
        <path d="M0 269 L21 277 L-3 284 M4 314 L24 299 L13 329 M30 345 L34 324 L46 351" opacity="0.55" />
        <path d="M45 376 L50 354 L25 347 L50 338 L44 320 L69 329 L96 311 L84 343 Z" fill={accent} fillOpacity="0.14" opacity="0.65" />
        {/* Jagged bottom fur collar line */}
        <path d="M42 289 L74 315 L96 290 L122 321 L145 293 L173 319 L202 289 L225 319 L249 293 L277 317 L308 289 L328 312 L365 276" fill={accent} fillOpacity="0.08" opacity="0.55" />
        {/* Side stripes & cheek flame lines */}
        {[false, true].map((flip) => (
          <g key={String(flip)} transform={flip ? "translate(408 0) scale(-1 1)" : undefined}>
            <path d="M42 96 L63 131 L43 120 Z M41 151 L64 183 L42 173 Z" fill={accent} fillOpacity="0.2" opacity="0.6" />
            <path d="M54 184 Q27 145 7 101 L39 133 L-8 79 L21 135 L-13 115 L15 201 L-8 195 L54 277 L35 218 L52 227 Z" fill={accent} fillOpacity="0.1" opacity="0.65" />
          </g>
        ))}
      </g>
    ),
  },
  cloud: {
    code: "CLOUD",
    bounds: [47, 110, 361, 326],
    path: `M72 352 C-2 352 -29 243 14 190
      C3 132 42 74 95 77 C125 -29 244 -48 300 43
      C338 41 374 80 369 130 C430 140 433 251 395 309
      Q371 352 333 352 Z`,
    renderMotif: (accent) => (
      <g fill="none" strokeLinecap="round">
        <path stroke="white" strokeWidth="6" opacity=".55"
          d="M111 77 C139 -10 235 -21 288 49 M31 164 Q36 100 89 94" />
        <path stroke={accent} strokeWidth="5" opacity=".3"
          d="M40 325 Q54 339 82 339 H325 Q365 339 385 297" />
      </g>
    ),
  },
  counter: {
    code: "COUNTER",
    bounds: [46, 76, 362, 308],
    // Wide storefront serving counter: overhanging striped awning + kiosk frame + wide protruding counter ledge
    path:
      "M 14 10 L 394 10 L 414 44 " +
      "C 394 52, 374 52, 360 44 " +
      "L 388 44 L 388 326 " +
      "L 410 340 L 410 364 L -2 364 L -2 340 L 20 326 " +
      "L 20 44 L 48 44 " +
      "C 34 52, 14 52, -6 44 Z",
    renderMotif: (accent) => (
      <g stroke={accent} fill="none" opacity="0.25">
        <line x1="88" y1="12" x2="80" y2="42" strokeWidth="2.6" />
        <line x1="164" y1="12" x2="162" y2="42" strokeWidth="2.6" />
        <line x1="244" y1="12" x2="246" y2="42" strokeWidth="2.6" />
        <line x1="320" y1="12" x2="328" y2="42" strokeWidth="2.6" />
        <line x1="12" y1="340" x2="396" y2="340" strokeWidth="2.6" />
      </g>
    ),
  },
  earth: {
    code: "EARTH",
    bounds: [46, 74, 362, 308],
    // Round planetary globe silhouette with fuller corners around bar + tilted 3D orbital wings
    path:
      "M 204 10 " +
      "C 308 10, 374 28, 392 68 " +
      "L 422 54 L 404 98 " +
      "C 412 144, 412 246, 398 296 " +
      "C 378 346, 302 364, 204 364 " +
      "C 102 364, 30 346, 12 304 " +
      "L -14 318 L 4 274 " +
      "C -4 228, -4 128, 8 76 " +
      "C 28 28, 102 10, 204 10 Z",
    renderMotif: (accent) => (
      <g stroke={accent} strokeWidth="1.8" fill="none" opacity="0.22">
        <ellipse cx="204" cy="187" rx="116" ry="168" />
        <path d="M 32 126 Q 204 152 376 126" />
        <path d="M 28 248 Q 204 274 380 248" />
        <path d="M 4 302 Q 204 252 402 72" strokeDasharray="6 6" />
      </g>
    ),
  },
  list: {
    code: "LIST",
    bounds: [46, 74, 362, 310],
    // Wide 3D Clipboard / Task Sheet with centered top binder clamp & bottom-right dog-ear page fold
    path:
      "M 140 20 L 140 4 C 140 -8, 156 -12, 174 -12 " +
      "L 234 -12 C 252 -12, 268 -8, 268 4 L 268 20 " +
      "L 372 20 C 384 20, 392 28, 392 40 " +
      "L 392 326 L 352 362 " +
      "L 36 362 C 24 362, 16 354, 16 342 " +
      "L 16 40 C 16 28, 24 20, 36 20 Z",
    renderMotif: (accent) => (
      <g stroke={accent} strokeWidth="1.8" fill="none" opacity="0.24" strokeLinecap="round" strokeLinejoin="round">
        <rect x="170" y="-1" width="68" height="13" rx="6.5" />
        <line x1="40" y1="54" x2="40" y2="338" strokeDasharray="4 6" />
        <path d="M 352 362 L 352 326 L 392 326" strokeWidth="2.2" />
      </g>
    ),
  },
};

export function getProjectShapeMeta(shapeKey) {
  return SHAPE_DEFS[shapeKey] || SHAPE_DEFS.list;
}

/**
 * Renders a crisp, high-contrast extruded 3D SVG shell around each themed project window.
 */
export function ProjectWindowShell({
  shapeKey = "list",
  token,
  isDragging = false,
  isMoved = false,
  children,
}) {
  const def = getProjectShapeMeta(shapeKey);

  // High-contrast 3D depth colors tuned for dark (#0b0e12) and warm creamy light (#f6f0e4) themes
  const extrudeBackFill = token.isDark ? "#0d292a" : "#d8ccb8";
  const extrudeBackStroke = token.isDark ? "rgba(45, 212, 191, 0.38)" : "rgba(138, 107, 63, 0.36)";
  const midBevelFill = token.isDark ? "#133538" : "#eae0cf";
  const frontStroke = isDragging
    ? token.accent
    : token.isDark
    ? "rgba(45, 212, 191, 0.45)"
    : "rgba(13, 107, 97, 0.38)";
  const rimHighlight = token.isDark ? "rgba(255, 255, 255, 0.22)" : "#fffdf8";
  const gloss = "pf-gloss-" + React.useId().replace(/:/g, "");
  const bounds = def.bounds;
  const [left, top, right, bottom] = bounds || [];
  const inset = bounds
    ? {
        position: "absolute",
        inset: "auto",
        left: ((left + 24) / 462) * 100 + "%",
        top: ((top + 36) / 442) * 100 + "%",
        width: ((right - left) / 462) * 100 + "%",
        height: ((bottom - top) / 442) * 100 + "%",
        margin: 0,
        padding: 0,
        transform: "none",
        boxSizing: "border-box",
        minWidth: 0,
        minHeight: 0,
        overflow: "auto",
        overflowWrap: "anywhere",
        scrollbarWidth: "thin",
        overscrollBehavior: "contain",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
      }
    : undefined;
  const surface = bounds ? { position: "relative", width: "100%", height: "100%" } : undefined;

  return (
    <div
      className={`pf-3d-wrap${isDragging ? " pf-is-dragging" : ""}${isMoved ? " pf-is-moved" : ""}`}
      style={{ width: "100%", height: "100%" }}
    >
      <div className="pf-3d-surface" style={surface}>
        <svg
          viewBox="-24 -36 462 442"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pf-3d-svg"
          style={
            bounds
              ? { ...surface, position: "absolute", inset: 0, pointerEvents: "none", strokeLinejoin: "round" }
              : undefined
          }
        >
          {/* Layer 1: Deep 3D Extruded Back Wall */}
          <path
            d={def.path}
            transform="translate(12, 14)"
            fill={extrudeBackFill}
            stroke={isDragging ? token.accent : extrudeBackStroke}
            strokeWidth="2"
          />
          {/* Layer 2: Mid 3D Stepped Bevel */}
          <path
            d={def.path}
            transform="translate(6, 7)"
            fill={midBevelFill}
            stroke={isDragging ? token.accent : extrudeBackStroke}
            strokeWidth="2"
          />
          {/* Layer 3: Front Face Window */}
          <path
            d={def.path}
            fill={token.card}
            stroke={frontStroke}
            strokeWidth="2.6"
            className="pf-3d-front-stroke"
          />
          {/* Inner Rim Specular Highlight */}
          <path
            d={def.path}
            transform="translate(-1.2, -1.2)"
            fill="none"
            stroke={rimHighlight}
            strokeWidth="1.2"
            opacity="0.55"
          />
          {/* Thematic Watermark Accents */}
          {def.renderMotif(token.accent)}
          {bounds && (
            <>
              <defs>
                <linearGradient id={gloss} x1="0%" y1="0%" x2="24%" y2="100%">
                  <stop stopColor={token.isDark ? "#fff" : "#fffdf7"} stopOpacity={token.isDark ? ".22" : ".55"} />
                  <stop offset=".38" stopColor={token.isDark ? "#fff" : "#fffdf7"} stopOpacity="0" />
                  <stop offset=".78" stopColor={token.isDark ? "#08152b" : "#9c7d52"} stopOpacity="0" />
                  <stop offset="1" stopColor={token.isDark ? "#08152b" : "#9c7d52"} stopOpacity={token.isDark ? ".16" : ".1"} />
                </linearGradient>
              </defs>
              <path d={def.path} fill={`url(#${gloss})`} />
            </>
          )}
        </svg>
        {bounds && (
          <style>{`
          .pf-3d-content[data-inset] > * {
            min-width: 0; max-width: 100%; box-sizing: border-box; flex-shrink: 0;
          }
          .pf-3d-content[data-inset] :is(img, video, canvas) { max-width: 100%; }
          .pf-3d-content[data-inset] :is(h1,h2,h3,h4,p) { white-space: normal; }
        `}</style>
        )}
        <div className="pf-3d-content" data-inset={bounds ? "" : undefined} style={inset}>
          {children}
        </div>
      </div>
    </div>
  );
}
