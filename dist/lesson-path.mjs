// CSS places stops in a winding grid while DOM and keyboard order stay linear.
export function stopPosition(index, columns = 4) {
  const row = Math.floor(index / columns);
  const offset = index % columns;
  return { row: row + 1, column: row % 2 ? columns - offset : offset + 1 };
}

export function connectorPath(from, to, width, columns) {
  const start = `M ${from.x} ${from.y}`;
  if (columns === 1 || Math.abs(from.y - to.y) < 1) return `${start} L ${to.x} ${to.y}`;

  // Keep the turn outside the labels. Physical coordinates automatically follow
  // both LTR and RTL layouts, including turns at either end of later rows.
  const side = from.x > width / 2 ? 1 : -1;
  const edge = side === 1 ? width - 4 : 4;
  const radius = Math.min(24, (to.y - from.y) / 2, Math.abs(edge - from.x) / 2);
  const corner = edge - side * radius;
  return `${start} H ${corner} Q ${edge} ${from.y} ${edge} ${from.y + radius}`
    + ` V ${to.y - radius} Q ${edge} ${to.y} ${corner} ${to.y} H ${to.x}`;
}

export function connectLessonPaths(root) {
  const paths = [...root.querySelectorAll('[data-lesson-path]')];
  if (!paths.length) return () => {};
  const view = root.ownerDocument.defaultView;

  // Only reads layout. Every path is measured before any is drawn, because drawing
  // changes the page and the next read would then force a fresh layout for each path.
  function measure(path) {
    const bounds = path.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return null; // A collapsed level has no layout yet.
    const route = path.querySelector('.path-stops');
    const columns = Number(view.getComputedStyle(route).getPropertyValue('--path-columns'));
    const points = [...route.querySelectorAll('.path-stop')].map(button => {
      const dot = button.querySelector('.path-stop-dot').getBoundingClientRect();
      return { x: dot.left - bounds.left + dot.width / 2, y: dot.top - bounds.top + dot.height / 2,
        complete: button.classList.contains('is-complete') };
    });
    return { path, bounds, columns, points };
  }

  function draw({ path, bounds, columns, points }) {
    const svg = path.querySelector('.path-connections');
    svg.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
    const segments = points.slice(0, -1).map((point, index) => {
      const next = points[index + 1];
      const segment = root.ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'path');
      segment.setAttribute('d', connectorPath(point, next, bounds.width, columns));
      if (point.complete && next.complete) segment.setAttribute('class', 'is-complete');
      return segment;
    });
    svg.replaceChildren(...segments);
  }

  // The observer reports each path once it starts watching (after the browser lays the new
  // screen out, before it paints it) and again whenever a path resizes or a level opens,
  // so the connections are drawn once, from the browser's own layout.
  const observer = new view.ResizeObserver(entries => entries.map(entry => measure(entry.target)).filter(Boolean).forEach(draw));
  paths.forEach(path => observer.observe(path));
  return () => observer.disconnect();
}
