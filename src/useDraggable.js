import { useState, useRef, useEffect, useCallback } from "react";

const INTERACTIVE_SELECTOR = "a, button, input, textarea, select, label, [data-no-drag='true']";

function hasOffset(pos) {
  return Boolean(pos && (pos.x !== 0 || pos.y !== 0));
}

/**
 * Tracks independent free-drag offsets and stacking order for a group of movable windows or tiles.
 */
export function useDraggableGroup(initialZ = 10) {
  const [offsets, setOffsets] = useState({});
  const [zOrders, setZOrders] = useState({});
  const [draggingKey, setDraggingKey] = useState(null);

  const offsetsRef = useRef(offsets);
  offsetsRef.current = offsets;

  const topZRef = useRef(initialZ);
  const cleanupRef = useRef(null);

  useEffect(() => {
    return () => {
      if (cleanupRef.current) cleanupRef.current();
    };
  }, []);

  const handlePointerDown = useCallback((key, e, options = {}) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (!options.allowInteractive && e.target && e.target.closest(INTERACTIVE_SELECTOR)) {
      return;
    }
    if (
      options.touchHandleSelector &&
      e.pointerType === "touch" &&
      (!e.target || !e.target.closest(options.touchHandleSelector))
    ) {
      return;
    }

    e.preventDefault();

    if (cleanupRef.current) {
      cleanupRef.current();
    }

    const startX = e.clientX;
    const startY = e.clientY;
    const current = offsetsRef.current[key] || { x: 0, y: 0 };
    const nextZ = ++topZRef.current;

    setZOrders((prev) => ({ ...prev, [key]: nextZ }));
    setDraggingKey(key);

    const prevSelect = document.body.style.userSelect;
    document.body.style.userSelect = "none";

    const onPointerMove = (moveEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      setOffsets((prev) => ({
        ...prev,
        [key]: { x: current.x + dx, y: current.y + dy },
      }));
    };

    const stopDragging = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", stopDragging);
      window.removeEventListener("pointercancel", stopDragging);
      document.body.style.userSelect = prevSelect;
      setDraggingKey((curr) => (curr === key ? null : curr));
      cleanupRef.current = null;
    };

    cleanupRef.current = stopDragging;
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);
  }, []);

  const resetAll = useCallback(() => {
    if (cleanupRef.current) cleanupRef.current();
    setOffsets({});
    setZOrders({});
    setDraggingKey(null);
  }, []);

  const hasMoved = Object.values(offsets).some(hasOffset);

  const getItemState = useCallback(
    (key) => {
      const pos = offsets[key] || { x: 0, y: 0 };
      const isDragging = draggingKey === key;
      const isMoved = hasOffset(pos);
      const zIndex = isDragging ? topZRef.current + 5 : zOrders[key] || 1;
      return {
        pos,
        isDragging,
        isMoved,
        zIndex,
        style: {
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
          zIndex,
          position: "relative",
          transition: isDragging ? "none" : "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
        },
      };
    },
    [offsets, zOrders, draggingKey]
  );

  return {
    handlePointerDown,
    getItemState,
    resetAll,
    hasMoved,
  };
}

/**
 * Tracks free-drag (x, y) offset for a single standalone window such as a modal, form, or chat box.
 */
export function useDraggableSingle() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const offsetRef = useRef(offset);
  offsetRef.current = offset;
  const cleanupRef = useRef(null);

  useEffect(() => {
    return () => {
      if (cleanupRef.current) cleanupRef.current();
    };
  }, []);

  const handlePointerDown = useCallback((e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target && e.target.closest(INTERACTIVE_SELECTOR)) return;

    e.preventDefault();
    if (cleanupRef.current) cleanupRef.current();

    const startX = e.clientX;
    const startY = e.clientY;
    const origin = offsetRef.current;

    setIsDragging(true);
    const prevSelect = document.body.style.userSelect;
    document.body.style.userSelect = "none";

    const onPointerMove = (moveEvent) => {
      setOffset({
        x: origin.x + (moveEvent.clientX - startX),
        y: origin.y + (moveEvent.clientY - startY),
      });
    };

    const stopDragging = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", stopDragging);
      window.removeEventListener("pointercancel", stopDragging);
      document.body.style.userSelect = prevSelect;
      setIsDragging(false);
      cleanupRef.current = null;
    };

    cleanupRef.current = stopDragging;
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);
  }, []);

  const resetOffset = useCallback(() => {
    if (cleanupRef.current) cleanupRef.current();
    setOffset({ x: 0, y: 0 });
    setIsDragging(false);
  }, []);

  return {
    offset,
    isMoved: hasOffset(offset),
    isDragging,
    handlePointerDown,
    resetOffset,
  };
}
