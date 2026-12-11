import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import PortfolioUiPreview from './PortfolioUiPreview';
import usePhoenixLingerGlow from './usePhoenixLingerGlow';

/**
 * Square hero grid. Every cell is one tile.
 * Larger slots show more tiles; smaller slots hide the later ones.
 */
const HERO_TILES = [
  { id: 'clubs-a', kind: 'clubs', bubbleId: 'a', enterRotate: -8 },
  { id: 'analytics-a', kind: 'analytics', bubbleId: 'a', enterRotate: -4 },
  { id: 'monetization-a', kind: 'monetization', bubbleId: 'a', enterRotate: 4 },
  { id: 'discovery-a', kind: 'discovery', bubbleId: 'a', enterRotate: 8 },
  { id: 'clubs-b', kind: 'clubs', bubbleId: 'b', enterRotate: -8 },
  { id: 'analytics-b', kind: 'analytics', bubbleId: 'b', enterRotate: -4 },
  { id: 'monetization-b', kind: 'monetization', bubbleId: 'b', enterRotate: 4 },
  { id: 'discovery-b', kind: 'discovery', bubbleId: 'b', enterRotate: -4 },
  { id: 'clubs-c', kind: 'clubs', bubbleId: 'c', enterRotate: 8 },
];

const INITIAL_ORDER = HERO_TILES.map((t) => t.id);

/** Primary surfaces stay. Later tiles return only when a cell still fits. */
const TILE_PRIORITY = [
  'clubs-a',
  'analytics-a',
  'monetization-a',
  'discovery-a',
  'clubs-b',
  'analytics-b',
  'monetization-b',
  'discovery-b',
  'clubs-c',
];

/** Wide tiles in the desktop row. The rest of the wall is one cell. */
const WIDE_SPAN = {
  'clubs-a': 2,
  'discovery-a': 2,
  'monetization-b': 2,
};

const MODES = {
  wide: { cols: 6, rows: 2, count: 9, wide: true },
  side: { cols: 3, rows: 2, count: 6, wide: false },
  phone: { cols: 1, rows: 1, count: 1, wide: false },
};

/** One readable phone surface at a time. Order is the product story. */
const PHONE_SURFACES = ['analytics-a', 'clubs-a', 'monetization-a', 'discovery-a'];

const LIQUID = { type: 'spring', stiffness: 180, damping: 16, mass: 0.85 };

/** FM 7 has no MotionValue.jump - stop any animation and set immediately. */
function jumpTo(motionVal, value) {
  motionVal.stop();
  motionVal.set(value);
}

function packOrder(order, cols, rows, wide) {
  const occupied = Array.from({ length: rows }, () => Array(cols).fill(false));
  const places = new Map();

  for (const id of order) {
    const span = wide && WIDE_SPAN[id] ? WIDE_SPAN[id] : 1;
    let placed = false;
    for (let r = 0; r < rows && !placed; r += 1) {
      for (let c = 0; c <= cols - span; c += 1) {
        let free = true;
        for (let s = 0; s < span; s += 1) {
          if (occupied[r][c + s]) free = false;
        }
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

/** Write a reordered visible run back into the full sequence. Hidden tiles stay put. */
function mergeVisibleOrder(fullOrder, visibleSet, nextVisible) {
  let index = 0;
  return fullOrder.map((id) => {
    if (!visibleSet.has(id)) return id;
    const next = nextVisible[index];
    index += 1;
    return next || id;
  });
}

function cellSize(slotW, slotH, cols, rows, gap) {
  const cellW = (slotW - (cols - 1) * gap) / cols;
  const cellH = (slotH - (rows - 1) * gap) / rows;
  return Math.min(cellW, cellH);
}

function measureWall(el, cols, rows) {
  const rect = el.getBoundingClientRect();
  const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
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

/** Keep a translated tile box inside the wall. */
function clampDelta(from, deltaX, deltaY, metrics, span) {
  const width = span * metrics.cellW + Math.max(0, span - 1) * metrics.gap;
  const height = metrics.cellH;
  const left = from.x + deltaX;
  const top = from.y + deltaY;
  const clampedLeft = Math.max(0, Math.min(metrics.rect.width - width, left));
  const clampedTop = Math.max(0, Math.min(metrics.rect.height - height, top));
  return {
    x: clampedLeft - from.x,
    y: clampedTop - from.y,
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
  dense,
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
      data-span={placement.span || 1}
      layout={reduceMotion ? false : 'position'}
      layoutDependency={placement.layoutKey}
      style={{
        gridColumn: placement.gridColumn,
        gridRow: placement.gridRow,
        x: previewX,
        y: previewY,
        zIndex: isDragging ? 30 : isHovered ? 20 : 1,
      }}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        layout: LIQUID,
        opacity: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
        scale: LIQUID,
        y: LIQUID,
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
            borderRadius: dense ? 12 : 16,
            touchAction: dragEnabled ? 'none' : 'pan-y',
            boxShadow: glowActive
              ? 'inset 0 0 28px rgba(255, 140, 32, 0.45)'
              : 'inset 0 0 0 rgba(255, 140, 32, 0)',
          }}
          drag={dragEnabled}
          dragSnapToOrigin={false}
          dragElastic={0}
          dragMomentum={false}
          dragConstraints={dragConstraintsRef}
          dragTransition={{ bounceStiffness: 220, bounceDamping: 14 }}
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
              borderRadius: dense ? 8 : 12,
              inset: dense ? 5 : 8,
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

function PhoneShowcase() {
  const [index, setIndex] = useState(0);
  const originX = useRef(0);
  const surfaces = PHONE_SURFACES.map((id) => HERO_TILES.find((tile) => tile.id === id)).filter(Boolean);
  const tile = surfaces[index] || surfaces[0];
  const step = (dir) => {
    setIndex((current) => (current + dir + surfaces.length) % surfaces.length);
  };

  if (!tile) return null;

  return (
    <div className="flex h-full min-h-0 w-full flex-col items-center justify-end gap-2">
      <div
        className="h-[70%] min-h-0 w-full max-w-[22rem] touch-pan-y overflow-hidden rounded-[1.35rem] border border-[#E8DFC6] bg-[#FBF8F1]"
        onPointerDown={(event) => {
          originX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          const dx = event.clientX - originX.current;
          if (dx < -36) step(1);
          else if (dx > 36) step(-1);
        }}
      >
        <PortfolioUiPreview
          key={tile.id}
          kind={tile.kind}
          variant="page"
          bubbleId={tile.bubbleId}
          interactive
          ambient
        />
      </div>
      <div className="flex items-center gap-2" role="tablist" aria-label="Product surfaces">
        {surfaces.map((item, itemIndex) => {
          const active = itemIndex === index;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={item.kind}
              onClick={() => setIndex(itemIndex)}
              className={`portfolio-chrome-btn h-1.5 rounded-full !border-0 !p-0 ${
                active ? 'w-4 !bg-[#6B5C45]' : 'w-1.5 !bg-[#C4B496]'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

/**
 * Home UI wall. Desktop is a wide two-row bento under the headline.
 * Tablet keeps a fixed 3×2 on the right. Phones show one full product surface.
 * Drag reorders the tiles that are on screen.
 */
export default function HeroUiPlayground() {
  const reduce = useReducedMotion();
  const slotRef = useRef(null);
  const wallRef = useRef(null);
  const elRefs = useRef({});
  const visibleOrderRef = useRef(INITIAL_ORDER);
  const visibleSetRef = useRef(new Set(TILE_PRIORITY));
  const pendingSwapRef = useRef(null);
  const hoverTargetRef = useRef(-1);
  const draggingIdRef = useRef(null);
  const dragIndexRef = useRef(-1);
  const settleRef = useRef(null);

  const [order, setOrder] = useState(INITIAL_ORDER);
  const [mode, setMode] = useState('wide');
  const [square, setSquare] = useState(null);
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

  const { cols, rows, count, wide } = MODES[mode];
  const gap = wide ? 16 : (square?.gap || 12);
  const cell = square?.cell || 160;
  const dense = !wide && cell < 150;
  const dragEnabled = Boolean(canDrag && !reduce);

  const visibleSet = useMemo(
    () => new Set(TILE_PRIORITY.slice(0, count)),
    [count],
  );
  const visibleOrder = useMemo(
    () => order.filter((id) => visibleSet.has(id)),
    [order, visibleSet],
  );
  visibleOrderRef.current = visibleOrder;
  visibleSetRef.current = visibleSet;

  const places = useMemo(
    () => packOrder(visibleOrder, cols, rows, wide),
    [visibleOrder, cols, rows, wide],
  );

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const wideQuery = window.matchMedia('(min-width: 1024px)');
    const sideQuery = window.matchMedia('(min-width: 640px)');
    const sync = () => {
      setMode(wideQuery.matches ? 'wide' : sideQuery.matches ? 'side' : 'phone');
    };
    sync();
    wideQuery.addEventListener?.('change', sync);
    sideQuery.addEventListener?.('change', sync);
    return () => {
      wideQuery.removeEventListener?.('change', sync);
      sideQuery.removeEventListener?.('change', sync);
    };
  }, []);

  useLayoutEffect(() => {
    const el = slotRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const measure = () => {
      if (wide) {
        setSquare(null);
        return;
      }
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w < 8 || h < 8) return;
      const nextGap = w < 520 ? 10 : 14;
      const nextCell = Math.max(72, cellSize(w - 16, h - 16, cols, rows, nextGap));
      setSquare((prev) => (
        prev
        && prev.gap === nextGap
        && Math.abs(prev.cell - nextCell) < 1
          ? prev
          : { cell: nextCell, gap: nextGap }
      ));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [wide, cols, rows]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanDrag(fine.matches);
    sync();
    fine.addEventListener?.('change', sync);
    return () => fine.removeEventListener?.('change', sync);
  }, []);

  const registerEl = useCallback((id, node) => {
    if (node) elRefs.current[id] = node;
    else delete elRefs.current[id];
  }, []);

  const clearPreviews = useCallback(
    (exceptId) => {
      for (const tile of HERO_TILES) {
        if (tile.id === exceptId) continue;
        animate(motionBag[tile.id].previewX, 0, LIQUID);
        animate(motionBag[tile.id].previewY, 0, LIQUID);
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
      const metrics = measureWall(wall, cols, rows);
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

      const currentOrder = visibleOrderRef.current;
      const currentPlaces = packOrder(currentOrder, cols, rows, wide);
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
      const nextPlaces = packOrder(next, cols, rows, wide);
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
        const delta = clampDelta(from, to.x - from.x, to.y - from.y, metrics, toPlace.span || 1);
        animate(motionBag[id].previewX, delta.x, LIQUID);
        animate(motionBag[id].previewY, delta.y, LIQUID);
      }
    },
    [clearPreviews, cols, motionBag, rows, wide],
  );

  const commitSwap = useCallback(() => {
    const pending = pendingSwapRef.current;
    pendingSwapRef.current = null;
    hoverTargetRef.current = -1;

    if (!pending) {
      // No rearrange - spring every tile back inside its cell.
      for (const tile of HERO_TILES) {
        animate(motionBag[tile.id].previewX, 0, LIQUID);
        animate(motionBag[tile.id].previewY, 0, LIQUID);
        animate(motionBag[tile.id].dragX, 0, LIQUID);
        animate(motionBag[tile.id].dragY, 0, LIQUID);
      }
      return;
    }

    const wall = wallRef.current;
    const currentOrder = visibleOrderRef.current;
    const dragId = pending.dragId;
    if (!wall || !dragId) {
      setOrder((full) => mergeVisibleOrder(full, visibleSetRef.current, pending.next));
      return;
    }

    const metrics = measureWall(wall, cols, rows);
    const fromPlaces = packOrder(currentOrder, cols, rows, wide);
    const toPlaces = packOrder(pending.next, cols, rows, wide);
    const from = fromPlaces.get(dragId);
    const to = toPlaces.get(dragId);

    // After CSS grid jumps the tile to its new cell, offset drag so it
    // stays under the pointer, then spring home.
    if (from && to) {
      const rawX = (from.c - to.c) * (metrics.cellW + metrics.gap);
      const rawY = (from.r - to.r) * (metrics.cellH + metrics.gap);
      const span = from.span || 1;
      const width = span * metrics.cellW + Math.max(0, span - 1) * metrics.gap;
      const next = cellOrigin(to, metrics);
      const dragNowX = motionBag[dragId].dragX.get() + rawX;
      const dragNowY = motionBag[dragId].dragY.get() + rawY;
      const left = next.x + dragNowX;
      const top = next.y + dragNowY;
      const clampedLeft = Math.max(0, Math.min(metrics.rect.width - width, left));
      const clampedTop = Math.max(0, Math.min(metrics.rect.height - metrics.cellH, top));
      settleRef.current = {
        id: dragId,
        dx: rawX + (clampedLeft - left),
        dy: rawY + (clampedTop - top),
      };
    } else {
      settleRef.current = { id: dragId, dx: 0, dy: 0 };
    }

    setOrder((full) => mergeVisibleOrder(full, visibleSetRef.current, pending.next));
  }, [cols, motionBag, rows, wide]);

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
    animate(mv.dragX, 0, LIQUID);
    animate(mv.dragY, 0, LIQUID);
  }, [order, motionBag]);

  const onTooltipMove = useCallback((event) => {
    const slot = slotRef.current;
    if (!slot) return;
    const rect = slot.getBoundingClientRect();
    setTooltip({
      x: event.clientX - rect.left + 14,
      y: event.clientY - rect.top + 16,
    });
  }, []);

  if (mode === 'phone') {
    return (
      <div
        ref={slotRef}
        className="relative flex h-full min-h-0 w-full overflow-hidden p-2"
        aria-label="Interactive product UI"
      >
        <PhoneShowcase />
      </div>
    );
  }

  const gridWidth = wide ? '100%' : cols * cell + Math.max(0, cols - 1) * gap;
  const gridHeight = wide ? '100%' : rows * cell + Math.max(0, rows - 1) * gap;
  const slotAlign = wide
    ? 'items-stretch justify-stretch'
    : mode === 'phone'
      ? 'items-center justify-center'
      : 'items-center justify-end';

  return (
    <div
      ref={slotRef}
      className={`relative flex h-full min-h-0 w-full overflow-visible p-2 select-none ${slotAlign}`}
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
        data-rows={rows}
        className={`portfolio-hero-wall relative grid ${wide ? 'h-full w-full' : 'shrink-0'}`}
        style={{
          width: gridWidth,
          height: gridHeight,
          gap,
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
        }}
      >
        {HERO_TILES.map((tile) => {
          const id = tile.id;
          const place = places.get(id);
          if (!place) return null;

          const index = visibleOrder.indexOf(id);
          const mv = motionBag[id];
          const isHovered = hoveredId === id;
          const isDragging = draggingId === id;

          return (
            <HeroTile
              key={id}
              tile={tile}
              dense={dense}
              reduceMotion={Boolean(reduce)}
              dragEnabled={dragEnabled}
              isHovered={isHovered}
              isDragging={isDragging}
              placement={{
                gridColumn: `${place.c + 1} / span ${place.span}`,
                gridRow: `${place.r + 1}`,
                span: place.span,
                layoutKey: mode,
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
