import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import PortfolioUiPreview from './PortfolioUiPreview';
import usePhoenixLingerGlow from './usePhoenixLingerGlow';

/**
 * Charles span pattern: 3 wide + 6 square in a fixed 6×2 wall.
 * Order is a packing sequence - geometry always fills the wall.
 */
const HERO_TILES = [
  { id: 'clubs-a', kind: 'clubs', bubbleId: 'a', span2: true, enterRotate: -8 },
  { id: 'analytics-a', kind: 'analytics', bubbleId: 'a', span2: false, enterRotate: -4 },
  { id: 'monetization-a', kind: 'monetization', bubbleId: 'a', span2: false, enterRotate: 4 },
  { id: 'discovery-a', kind: 'discovery', bubbleId: 'a', span2: true, enterRotate: 8 },
  { id: 'clubs-b', kind: 'clubs', bubbleId: 'b', span2: false, enterRotate: -8 },
  { id: 'analytics-b', kind: 'analytics', bubbleId: 'b', span2: false, enterRotate: -4 },
  { id: 'monetization-b', kind: 'monetization', bubbleId: 'b', span2: true, enterRotate: 4 },
  { id: 'discovery-b', kind: 'discovery', bubbleId: 'b', span2: false, enterRotate: -4 },
  { id: 'clubs-c', kind: 'clubs', bubbleId: 'c', span2: false, enterRotate: 8 },
];

const TILE_BY_ID = Object.fromEntries(HERO_TILES.map((t) => [t.id, t]));
const INITIAL_ORDER = HERO_TILES.map((t) => t.id);

const DESKTOP_COLS = 6;
const DESKTOP_ROWS = 2;
const COMPACT_COLS = 3;
const COMPACT_ROWS = 3;

const SPRING = { type: 'spring', stiffness: 480, damping: 28 };
const SETTLE = { type: 'spring', stiffness: 520, damping: 32 };

/** FM 7 has no MotionValue.jump - stop any animation and set immediately. */
function jumpTo(motionVal, value) {
  motionVal.stop();
  motionVal.set(value);
}

function packOrder(order, cols, rows) {
  const occupied = Array.from({ length: rows }, () => Array(cols).fill(false));
  const places = new Map();

  for (const id of order) {
    const span = TILE_BY_ID[id]?.span2 ? 2 : 1;
    let placed = false;
    for (let r = 0; r < rows && !placed; r += 1) {
      for (let c = 0; c <= cols - span; c += 1) {
        const free = !occupied[r][c] && (span === 1 || !occupied[r][c + 1]);
        if (!free) continue;
        for (let s = 0; s < span; s += 1) occupied[r][c + s] = true;
        places.set(id, { c, r, span });
        placed = true;
        break;
      }
    }
  }

  return places;
}

function measureWall(el, cols, rows, compact) {
  const rect = el.getBoundingClientRect();
  const gap = compact ? 14 : rect.width * (24 / 1272);
  const cellW = (rect.width - (cols - 1) * gap) / cols;
  const cellH = (rect.height - (rows - 1) * gap) / rows;
  return { rect, gap, cellW, cellH };
}

function cellOrigin(place, metrics) {
  return {
    x: place.c * (metrics.cellW + metrics.gap),
    y: place.r * (metrics.cellH + metrics.gap),
  };
}

function findTileAt(order, places, col, row) {
  for (const id of order) {
    const place = places.get(id);
    if (!place) continue;
    if (place.r === row && col >= place.c && col < place.c + place.span) {
      return id;
    }
  }
  return null;
}

function HeroTile({
  tile,
  placement,
  compact,
  reduceMotion,
  dragEnabled,
  isHovered,
  isDragging,
  previewX,
  previewY,
  dragX,
  dragY,
  dragConstraintsRef,
  onHoverStart,
  onHoverEnd,
  onDragStart,
  onDrag,
  onDragEnd,
  registerEl,
}) {
  const glowActive = isHovered && !isDragging;
  const [glowEl, setGlowEl] = useState(null);
  usePhoenixLingerGlow(glowEl, glowActive, { reduceMotion });

  const setNode = useCallback(
    (node) => {
      registerEl(tile.id, node);
    },
    [registerEl, tile.id],
  );

  return (
    <motion.div
      className="[will-change:transform]"
      data-span={tile.span2 ? 2 : 1}
      style={{
        gridColumn: placement.gridColumn,
        gridRow: placement.gridRow,
        x: previewX,
        y: previewY,
        zIndex: isDragging ? 30 : isHovered ? 20 : 1,
      }}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, scale: 0.55, rotate: tile.enterRotate }
      }
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{
        opacity: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
        scale: { type: 'spring', stiffness: 260, damping: 22 },
        rotate: { type: 'spring', stiffness: 200, damping: 18, delay: 0.12 },
      }}
    >
      {/* Glow shell - no overflow so phoenix drop-shadow can bloom */}
      <div ref={setGlowEl} className="relative size-full will-change-[filter]">
        <motion.div
          ref={setNode}
          className={`relative size-full overflow-hidden bg-[#E4DFD4] will-change-transform ${
            dragEnabled ? 'cursor-grab active:cursor-grabbing' : ''
          }`}
          style={{
            x: dragX,
            y: dragY,
            borderRadius: compact ? 14 : 'calc(10 * var(--u))',
            touchAction: compact ? 'pan-y' : 'none',
          }}
          drag={dragEnabled}
          dragSnapToOrigin
          dragElastic={0.12}
          dragMomentum={false}
          dragConstraints={dragConstraintsRef}
          dragTransition={{ bounceStiffness: 520, bounceDamping: 28 }}
          whileHover={reduceMotion || isDragging ? undefined : { scale: 1.04 }}
          whileTap={dragEnabled ? { scale: 1.02 } : undefined}
          whileDrag={{ cursor: 'grabbing', zIndex: 30 }}
          onHoverStart={onHoverStart}
          onHoverEnd={onHoverEnd}
          onDragStart={onDragStart}
          onDrag={onDrag}
          onDragEnd={onDragEnd}
          tabIndex={-1}
          aria-label="Play around with this UI tile"
        >
          <div
            className="pointer-events-none absolute overflow-hidden"
            style={{
              borderRadius: compact ? 10 : 'calc(6 * var(--u))',
              inset: compact ? 6 : 'calc(4 * var(--u) - 1px)',
            }}
          >
            <div className="h-full w-full overflow-hidden rounded-[inherit] bg-[#FBF8F1]">
              <PortfolioUiPreview
                kind={tile.kind}
                variant="tile"
                bubbleId={tile.bubbleId}
                interactive={false}
                ambient
              />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/**
 * Charles-style hero UI bento - drag to rearrange, linger for phoenix glow.
 * Grid wall stays fixed; tiles pack into the same 6×2 footprint after every drop.
 */
export default function HeroUiPlayground() {
  const reduce = useReducedMotion();
  const wallRef = useRef(null);
  const elRefs = useRef({});
  const orderRef = useRef(INITIAL_ORDER);
  const pendingSwapRef = useRef(null);
  const hoverTargetRef = useRef(-1);
  const draggingIdRef = useRef(null);
  const dragIndexRef = useRef(-1);
  const settleRef = useRef(null);

  const [order, setOrder] = useState(INITIAL_ORDER);
  const [compact, setCompact] = useState(false);
  const [canDrag, setCanDrag] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [draggingId, setDraggingId] = useState(null);
  const [tooltip, setTooltip] = useState(null);

  // Stable motion values - preview (neighbors) + drag (each tile), owned by parent
  // so drop can apply Charles-style layout compensation.
  const previewX0 = useMotionValue(0);
  const previewY0 = useMotionValue(0);
  const dragX0 = useMotionValue(0);
  const dragY0 = useMotionValue(0);
  const previewX1 = useMotionValue(0);
  const previewY1 = useMotionValue(0);
  const dragX1 = useMotionValue(0);
  const dragY1 = useMotionValue(0);
  const previewX2 = useMotionValue(0);
  const previewY2 = useMotionValue(0);
  const dragX2 = useMotionValue(0);
  const dragY2 = useMotionValue(0);
  const previewX3 = useMotionValue(0);
  const previewY3 = useMotionValue(0);
  const dragX3 = useMotionValue(0);
  const dragY3 = useMotionValue(0);
  const previewX4 = useMotionValue(0);
  const previewY4 = useMotionValue(0);
  const dragX4 = useMotionValue(0);
  const dragY4 = useMotionValue(0);
  const previewX5 = useMotionValue(0);
  const previewY5 = useMotionValue(0);
  const dragX5 = useMotionValue(0);
  const dragY5 = useMotionValue(0);
  const previewX6 = useMotionValue(0);
  const previewY6 = useMotionValue(0);
  const dragX6 = useMotionValue(0);
  const dragY6 = useMotionValue(0);
  const previewX7 = useMotionValue(0);
  const previewY7 = useMotionValue(0);
  const dragX7 = useMotionValue(0);
  const dragY7 = useMotionValue(0);
  const previewX8 = useMotionValue(0);
  const previewY8 = useMotionValue(0);
  const dragX8 = useMotionValue(0);
  const dragY8 = useMotionValue(0);

  const motionBag = useMemo(
    () => ({
      'clubs-a': { previewX: previewX0, previewY: previewY0, dragX: dragX0, dragY: dragY0 },
      'analytics-a': { previewX: previewX1, previewY: previewY1, dragX: dragX1, dragY: dragY1 },
      'monetization-a': { previewX: previewX2, previewY: previewY2, dragX: dragX2, dragY: dragY2 },
      'discovery-a': { previewX: previewX3, previewY: previewY3, dragX: dragX3, dragY: dragY3 },
      'clubs-b': { previewX: previewX4, previewY: previewY4, dragX: dragX4, dragY: dragY4 },
      'analytics-b': { previewX: previewX5, previewY: previewY5, dragX: dragX5, dragY: dragY5 },
      'monetization-b': { previewX: previewX6, previewY: previewY6, dragX: dragX6, dragY: dragY6 },
      'discovery-b': { previewX: previewX7, previewY: previewY7, dragX: dragX7, dragY: dragY7 },
      'clubs-c': { previewX: previewX8, previewY: previewY8, dragX: dragX8, dragY: dragY8 },
    }),
    [
      previewX0, previewY0, dragX0, dragY0,
      previewX1, previewY1, dragX1, dragY1,
      previewX2, previewY2, dragX2, dragY2,
      previewX3, previewY3, dragX3, dragY3,
      previewX4, previewY4, dragX4, dragY4,
      previewX5, previewY5, dragX5, dragY5,
      previewX6, previewY6, dragX6, dragY6,
      previewX7, previewY7, dragX7, dragY7,
      previewX8, previewY8, dragX8, dragY8,
    ],
  );

  orderRef.current = order;

  const cols = compact ? COMPACT_COLS : DESKTOP_COLS;
  const rows = compact ? COMPACT_ROWS : DESKTOP_ROWS;
  const dragEnabled = Boolean(canDrag && !reduce);

  const places = useMemo(
    () => packOrder(order, cols, rows),
    [order, cols, rows],
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const narrow = window.matchMedia('(max-width: 1023px)');
    const sync = () => {
      setCanDrag(fine.matches);
      setCompact(narrow.matches);
    };
    sync();
    fine.addEventListener?.('change', sync);
    narrow.addEventListener?.('change', sync);
    return () => {
      fine.removeEventListener?.('change', sync);
      narrow.removeEventListener?.('change', sync);
    };
  }, []);

  const registerEl = useCallback((id, node) => {
    if (node) elRefs.current[id] = node;
    else delete elRefs.current[id];
  }, []);

  const clearPreviews = useCallback(
    (exceptId) => {
      for (const tile of HERO_TILES) {
        if (tile.id === exceptId) continue;
        animate(motionBag[tile.id].previewX, 0, SPRING);
        animate(motionBag[tile.id].previewY, 0, SPRING);
      }
      pendingSwapRef.current = null;
      hoverTargetRef.current = -1;
    },
    [motionBag],
  );

  const previewSwap = useCallback(
    (dragIndex, clientX, clientY) => {
      const wall = wallRef.current;
      if (!wall) return;
      const metrics = measureWall(wall, cols, rows, compact);
      const localX = clientX - metrics.rect.left;
      const localY = clientY - metrics.rect.top;
      if (
        localX < 0 ||
        localY < 0 ||
        localX > metrics.rect.width ||
        localY > metrics.rect.height
      ) {
        if (hoverTargetRef.current !== -1) clearPreviews();
        return;
      }

      const col = Math.max(
        0,
        Math.min(cols - 1, Math.floor(localX / (metrics.cellW + metrics.gap))),
      );
      const row = Math.max(
        0,
        Math.min(
          rows - 1,
          Math.floor((localY + metrics.gap / 2) / (metrics.cellH + metrics.gap)),
        ),
      );

      const currentOrder = orderRef.current;
      const currentPlaces = packOrder(currentOrder, cols, rows);
      const dragId = currentOrder[dragIndex];
      const overId = findTileAt(currentOrder, currentPlaces, col, row);
      if (!overId || overId === dragId) {
        if (hoverTargetRef.current !== -1) clearPreviews(dragId);
        return;
      }

      const overIndex = currentOrder.indexOf(overId);
      if (overIndex === hoverTargetRef.current) return;

      const next = [...currentOrder];
      const [moved] = next.splice(dragIndex, 1);
      next.splice(overIndex, 0, moved);
      const nextPlaces = packOrder(next, cols, rows);
      // Reject anything that doesn't fully place every tile in the wall.
      if (nextPlaces.size !== next.length) {
        clearPreviews(dragId);
        return;
      }

      hoverTargetRef.current = overIndex;
      pendingSwapRef.current = { target: overIndex, next, dragId };

      for (const id of currentOrder) {
        if (id === dragId) continue;
        const fromPlace = currentPlaces.get(id);
        const toPlace = nextPlaces.get(id);
        if (!fromPlace || !toPlace) continue;
        const from = cellOrigin(fromPlace, metrics);
        const to = cellOrigin(toPlace, metrics);
        animate(motionBag[id].previewX, to.x - from.x, SPRING);
        animate(motionBag[id].previewY, to.y - from.y, SPRING);
      }
    },
    [clearPreviews, cols, compact, motionBag, rows],
  );

  const commitSwap = useCallback(() => {
    const pending = pendingSwapRef.current;
    pendingSwapRef.current = null;
    hoverTargetRef.current = -1;

    if (!pending) {
      // No rearrange - clear leftover neighbor previews.
      for (const tile of HERO_TILES) {
        jumpTo(motionBag[tile.id].previewX, 0);
        jumpTo(motionBag[tile.id].previewY, 0);
      }
      return;
    }

    const wall = wallRef.current;
    const currentOrder = orderRef.current;
    const dragId = pending.dragId;
    if (!wall || !dragId) {
      setOrder(pending.next);
      return;
    }

    const metrics = measureWall(wall, cols, rows, compact);
    const fromPlaces = packOrder(currentOrder, cols, rows);
    const toPlaces = packOrder(pending.next, cols, rows);
    const from = fromPlaces.get(dragId);
    const to = toPlaces.get(dragId);

    // Charles compensation: after CSS grid jumps the tile to its new cell,
    // offset drag so it stays under the pointer, then spring home.
    if (from && to) {
      settleRef.current = {
        id: dragId,
        dx: (from.c - to.c) * (metrics.cellW + metrics.gap),
        dy: (from.r - to.r) * (metrics.cellH + metrics.gap),
      };
    } else {
      settleRef.current = { id: dragId, dx: 0, dy: 0 };
    }

    setOrder(pending.next);
  }, [cols, compact, motionBag, rows]);

  // After order commits: zero neighbor previews, compensate dragged tile, settle.
  useLayoutEffect(() => {
    const settle = settleRef.current;
    settleRef.current = null;

    for (const tile of HERO_TILES) {
      jumpTo(motionBag[tile.id].previewX, 0);
      jumpTo(motionBag[tile.id].previewY, 0);
    }

    if (!settle) return;

    const mv = motionBag[settle.id];
    if (!mv) return;
    jumpTo(mv.dragX, mv.dragX.get() + settle.dx);
    jumpTo(mv.dragY, mv.dragY.get() + settle.dy);
    animate(mv.dragX, 0, SETTLE);
    animate(mv.dragY, 0, SETTLE);
  }, [order, motionBag]);

  const onTooltipMove = useCallback((event) => {
    const wall = wallRef.current;
    if (!wall) return;
    const rect = wall.getBoundingClientRect();
    setTooltip({
      x: event.clientX - rect.left + 14,
      y: event.clientY - rect.top + 16,
    });
  }, []);

  return (
    <div
      className="relative w-full max-w-full overflow-visible select-none max-lg:max-w-[min(100%,calc(100svh-250px))]"
      aria-label="Interactive product UI tiles"
      onPointerMove={(event) => {
        if (hoveredId && !draggingId && canDrag) onTooltipMove(event);
      }}
      onPointerLeave={() => {
        setHoveredId(null);
        setTooltip(null);
      }}
    >
      <div
        ref={wallRef}
        data-cols={cols}
        className="portfolio-hero-wall grid aspect-[1272/408] grid-cols-6 grid-rows-2 max-lg:aspect-auto max-lg:!grid-cols-3 max-lg:!grid-rows-none"
        style={{
          gap: compact ? 14 : undefined,
        }}
      >
        {HERO_TILES.map((tile) => {
          const id = tile.id;
          const place = places.get(id);
          if (!place) return null;

          const index = order.indexOf(id);
          const mv = motionBag[id];
          const isHovered = hoveredId === id;
          const isDragging = draggingId === id;

          return (
            <HeroTile
              key={id}
              tile={tile}
              compact={compact}
              reduceMotion={Boolean(reduce)}
              dragEnabled={dragEnabled}
              isHovered={isHovered}
              isDragging={isDragging}
              placement={{
                gridColumn: `${place.c + 1} / span ${place.span}`,
                gridRow: `${place.r + 1}`,
              }}
              previewX={mv.previewX}
              previewY={mv.previewY}
              dragX={mv.dragX}
              dragY={mv.dragY}
              dragConstraintsRef={wallRef}
              registerEl={registerEl}
              onHoverStart={() => {
                if (draggingIdRef.current) return;
                setHoveredId(id);
              }}
              onHoverEnd={() => {
                if (draggingIdRef.current === id) return;
                setHoveredId((current) => (current === id ? null : current));
                setTooltip(null);
              }}
              onDragStart={() => {
                draggingIdRef.current = id;
                dragIndexRef.current = index;
                setDraggingId(id);
                setHoveredId(id);
                setTooltip(null);
              }}
              onDrag={(event, info) => {
                const clientX = Number.isFinite(event.clientX)
                  ? event.clientX
                  : info.point.x;
                const clientY = Number.isFinite(event.clientY)
                  ? event.clientY
                  : info.point.y;
                const dragIndex = dragIndexRef.current;
                if (dragIndex < 0) return;
                previewSwap(dragIndex, clientX, clientY);
              }}
              onDragEnd={() => {
                commitSwap();
                draggingIdRef.current = null;
                dragIndexRef.current = -1;
                setDraggingId(null);
                setHoveredId(null);
              }}
            />
          );
        })}
      </div>

      {tooltip && hoveredId && !draggingId && canDrag && !reduce ? (
        <div
          className="pointer-events-none absolute z-40 rounded-full border border-[#3B2F1A]/15 bg-white/95 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#3B2F1A] shadow-sm"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          play around
        </div>
      ) : null}
    </div>
  );
}
