type Vector3 = readonly [number, number, number];

const vertices: readonly Vector3[] = [
	[-1, -1, -1],
	[1, -1, -1],
	[1, 1, -1],
	[-1, 1, -1],
	[-1, -1, 1],
	[1, -1, 1],
	[1, 1, 1],
	[-1, 1, 1],
];
const cubeEdges = [
	[0, 1], [1, 2], [2, 3], [3, 0],
	[4, 5], [5, 6], [6, 7], [7, 4],
	[0, 4], [1, 5], [2, 6], [3, 7],
] as const;
const networkNodes: readonly Vector3[] = [
	[-1.85, -0.35, 0.2],
	[1.9, -0.15, -0.25],
	[-1.4, 1.05, 0.8],
	[1.35, 1.25, -0.6],
	[0, -1.7, 0.1],
	[0.35, 0, 1.85],
	[-0.1, 0, -1.9],
];
const streams = [
	[0, 2], [1, 3], [4, 5], [6, 0], [2, 5], [3, 4],
] as const;
const particleStreams = [
	{
		color: '#22d3ee',
		phase: 0,
		points: [[-0.08, 0.68], [0.08, 0.34], [0.2, 0.99], [0.56, 0.83]],
	},
	{
		color: '#38bdf8',
		phase: 0.29,
		points: [[1.08, -0.08], [0.76, 0.25], [1.03, 0.54], [0.75, 0.91]],
	},
	{
		color: '#818cf8',
		phase: 0.58,
		points: [[-0.08, 0.3], [0.28, 0.08], [0.58, 0.48], [1.08, 0.35]],
	},
] as const;

export function mountArchitectureScene(canvas: HTMLCanvasElement): () => void {
	const scene = canvas.closest<HTMLElement>('[data-architecture-scene]');
	const hero = scene?.closest<HTMLElement>('.hero');
	const context = canvas.getContext('2d', { alpha: true });

	if (!scene || !hero || !context) {
		throw new Error('The architecture hero visualization could not be initialized.');
	}

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const hint = scene.querySelector<HTMLElement>('[data-scroll-hint]');
	const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
	const rotation = { x: -0.38, y: 0.55, z: -0.08 };
	const targetRotation = { ...rotation };
	let width = 1;
	let height = 1;
	let pixelRatio = 1;
	let scrollProgress = 0;
	let targetMouseX = 0;
	let targetMouseY = 0;
	let mouseX = 0;
	let mouseY = 0;
	let visible = false;
	let animationFrame = 0;
	let lastTimestamp = 0;
	let disposed = false;

	function project([x, y, z]: Vector3) {
		const cosY = Math.cos(rotation.y);
		const sinY = Math.sin(rotation.y);
		const rotatedX = x * cosY - z * sinY;
		const rotatedZ = x * sinY + z * cosY;
		const cosX = Math.cos(rotation.x);
		const sinX = Math.sin(rotation.x);
		const rotatedY = y * cosX - rotatedZ * sinX;
		const depth = y * sinX + rotatedZ * cosX;
		const cosZ = Math.cos(rotation.z);
		const sinZ = Math.sin(rotation.z);
		const screenX = rotatedX * cosZ - rotatedY * sinZ;
		const screenY = rotatedX * sinZ + rotatedY * cosZ;
		const perspective = 4.4 / (4.4 + depth);
		const unit = Math.min(width, height) * 0.31;
		return {
			x: width * 0.5 + screenX * unit * perspective,
			y: height * 0.49 + screenY * unit * perspective,
		};
	}

	function drawCube(scale: number, color: string, opacity: number) {
		context.save();
		context.strokeStyle = color;
		context.lineWidth = scale > 0.8 ? 1.15 : 0.9;
		context.globalAlpha = opacity;
		context.shadowColor = color;
		context.shadowBlur = scale > 0.8 ? 13 : 7;

		for (const [fromIndex, toIndex] of cubeEdges) {
			const from = vertices[fromIndex];
			const to = vertices[toIndex];
			if (!from || !to) throw new Error('The architecture cube geometry is incomplete.');
			const a = project([from[0] * scale, from[1] * scale, from[2] * scale]);
			const b = project([to[0] * scale, to[1] * scale, to[2] * scale]);
			context.beginPath();
			context.moveTo(a.x, a.y);
			context.lineTo(b.x, b.y);
			context.stroke();
		}

		context.restore();
	}

	function drawOrbit(radius: number, plane: 'xy' | 'xz', opacity: number) {
		context.save();
		context.beginPath();
		for (let index = 0; index <= 96; index++) {
			const angle = (index / 96) * Math.PI * 2;
			const point: Vector3 =
				plane === 'xy'
					? [Math.cos(angle) * radius, Math.sin(angle) * radius, 0]
					: [Math.cos(angle) * radius, 0, Math.sin(angle) * radius];
			const projected = project(point);
			if (index === 0) context.moveTo(projected.x, projected.y);
			else context.lineTo(projected.x, projected.y);
		}
		context.strokeStyle = plane === 'xy' ? '#38bdf8' : '#818cf8';
		context.lineWidth = 0.8;
		context.globalAlpha = opacity;
		context.stroke();
		context.restore();
	}

	function drawGrid() {
		context.save();
		context.strokeStyle = '#38bdf8';
		context.lineWidth = 0.65;
		context.globalAlpha = 0.14;
		for (let step = -4; step <= 4; step++) {
			for (const axis of ['x', 'z'] as const) {
				const start: Vector3 = axis === 'x' ? [step * 0.7, 1.25, -2.8] : [-2.8, 1.25, step * 0.7];
				const end: Vector3 = axis === 'x' ? [step * 0.7, 1.25, 2.8] : [2.8, 1.25, step * 0.7];
				const a = project(start);
				const b = project(end);
				context.beginPath();
				context.moveTo(a.x, a.y);
				context.lineTo(b.x, b.y);
				context.stroke();
			}
		}
		context.restore();
	}

	function drawParticleStreams(timestamp: number) {
		for (const stream of particleStreams) {
			const [start, controlOne, controlTwo, end] = stream.points;
			const x = (value: number) => value * width;
			const y = (value: number) => value * height;

			context.save();
			context.beginPath();
			context.moveTo(x(start[0]), y(start[1]));
			context.bezierCurveTo(
				x(controlOne[0]),
				y(controlOne[1]),
				x(controlTwo[0]),
				y(controlTwo[1]),
				x(end[0]),
				y(end[1]),
			);
			context.strokeStyle = stream.color;
			context.lineWidth = 0.75;
			context.globalAlpha = 0.16;
			context.stroke();

			for (let index = 0; index < 46; index++) {
				const progress = (timestamp * 0.00006 + index / 46 + stream.phase) % 1;
				const inverse = 1 - progress;
				const px =
					inverse ** 3 * start[0] +
					3 * inverse ** 2 * progress * controlOne[0] +
					3 * inverse * progress ** 2 * controlTwo[0] +
					progress ** 3 * end[0];
				const py =
					inverse ** 3 * start[1] +
					3 * inverse ** 2 * progress * controlOne[1] +
					3 * inverse * progress ** 2 * controlTwo[1] +
					progress ** 3 * end[1];
				const radius = 0.8 + Math.sin(progress * Math.PI) * 1.15;
				context.beginPath();
				context.arc(x(px), y(py), radius, 0, Math.PI * 2);
				context.fillStyle = stream.color;
				context.globalAlpha = 0.12 + Math.sin(progress * Math.PI) * 0.72;
				context.shadowColor = stream.color;
				context.shadowBlur = 4 + Math.sin(progress * Math.PI) * 8;
				context.fill();
			}

			context.restore();
		}
	}

	function draw(timestamp: number) {
		context.clearRect(0, 0, width, height);
		const center = project([0, 0, 0]);
		const glow = context.createRadialGradient(
			center.x,
			center.y,
			0,
			center.x,
			center.y,
			Math.min(width, height) * 0.48,
		);
		glow.addColorStop(0, 'rgba(14, 165, 233, 0.16)');
		glow.addColorStop(0.52, 'rgba(79, 70, 229, 0.07)');
		glow.addColorStop(1, 'rgba(8, 12, 20, 0)');
		context.fillStyle = glow;
		context.fillRect(0, 0, width, height);

		drawGrid();
		drawOrbit(1.7, 'xy', 0.31);
		drawOrbit(2.05, 'xz', 0.23);

		const explosion = scrollProgress * 0.17;
		drawCube(1.05 + explosion, '#38bdf8', 0.72);
		drawCube(0.69 + explosion * 1.4, '#818cf8', 0.72);
		drawCube(0.38 + explosion * 2, '#22d3ee', 0.95);

		context.save();
		context.strokeStyle = '#6366f1';
		context.lineWidth = 0.8;
		context.globalAlpha = 0.42;
		for (const node of networkNodes) {
			const point = project(node);
			context.beginPath();
			context.moveTo(center.x, center.y);
			context.lineTo(point.x, point.y);
			context.stroke();
		}
		for (let index = 0; index < networkNodes.length; index++) {
			const point = project(networkNodes[index]);
			const glowRadius = index % 2 === 0 ? 4.2 : 3.2;
			const color = index % 2 === 0 ? '#38bdf8' : '#818cf8';
			context.beginPath();
			context.arc(point.x, point.y, glowRadius, 0, Math.PI * 2);
			context.fillStyle = color;
			context.shadowColor = color;
			context.shadowBlur = 12;
			context.globalAlpha = 0.9;
			context.fill();
		}
		context.restore();

		for (let index = 0; index < streams.length; index++) {
			const [fromIndex, toIndex] = streams[index];
			const fromNode = networkNodes[fromIndex];
			const toNode = networkNodes[toIndex];
			if (!fromNode || !toNode) throw new Error('The architecture event stream is incomplete.');
			const from = project(fromNode);
			const to = project(toNode);
			const progress = (timestamp * 0.00012 + index * 0.19 + scrollProgress * 0.18) % 1;
			const x = from.x + (to.x - from.x) * progress;
			const y = from.y + (to.y - from.y) * progress;
			const color = index % 2 === 0 ? '#67e8f9' : '#a5b4fc';
			context.save();
			context.beginPath();
			context.arc(x, y, 2.2, 0, Math.PI * 2);
			context.fillStyle = color;
			context.shadowColor = color;
			context.shadowBlur = 11;
			context.fill();
			context.restore();
		}

		drawParticleStreams(timestamp);

		const core = context.createRadialGradient(center.x - 4, center.y - 5, 0, center.x, center.y, 25);
		core.addColorStop(0, 'rgba(224, 242, 254, 0.92)');
		core.addColorStop(0.24, 'rgba(56, 189, 248, 0.86)');
		core.addColorStop(1, 'rgba(99, 102, 241, 0.08)');
		context.beginPath();
		context.arc(center.x, center.y, 25, 0, Math.PI * 2);
		context.fillStyle = core;
		context.fill();
	}

	function updateScroll() {
		scrollProgress = clamp(window.scrollY / Math.max(hero.offsetHeight, 720), 0, 1);
		if (hint) hint.classList.toggle('is-hidden', window.scrollY > 24);
	}

	function animate(timestamp: number) {
		animationFrame = 0;
		if (!visible || reducedMotion || disposed) return;
		const delta = lastTimestamp === 0 ? 1 : Math.min(timestamp - lastTimestamp, 40);
		lastTimestamp = timestamp;
		const easing = 1 - Math.pow(0.92, delta / 16.67);
		targetRotation.x = -0.38 + scrollProgress * 0.32 + targetMouseY * 0.13;
		targetRotation.y = 0.55 + scrollProgress * 0.85 + targetMouseX * 0.2;
		targetRotation.z = -0.08 + targetMouseX * 0.08;
		rotation.x += (targetRotation.x - rotation.x) * easing;
		rotation.y += (targetRotation.y - rotation.y) * easing;
		rotation.z += (targetRotation.z - rotation.z) * easing;
		mouseX += (targetMouseX - mouseX) * easing;
		mouseY += (targetMouseY - mouseY) * easing;
		scene.style.setProperty('--pointer-x', `${mouseX * 10}px`);
		scene.style.setProperty('--pointer-y', `${mouseY * 8}px`);
		draw(timestamp);
		animationFrame = window.requestAnimationFrame(animate);
	}

	function startAnimation() {
		if (!visible || reducedMotion || animationFrame !== 0 || disposed) return;
		lastTimestamp = 0;
		animationFrame = window.requestAnimationFrame(animate);
	}

	function stopAnimation() {
		if (animationFrame === 0) return;
		window.cancelAnimationFrame(animationFrame);
		animationFrame = 0;
	}

	function resize() {
		const bounds = scene.getBoundingClientRect();
		width = Math.max(1, bounds.width);
		height = Math.max(1, bounds.height);
		pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
		canvas.width = Math.round(width * pixelRatio);
		canvas.height = Math.round(height * pixelRatio);
		context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
		draw(0);
	}

	function handlePointerMove(event: PointerEvent) {
		if (reducedMotion || event.pointerType === 'touch') return;
		const bounds = scene.getBoundingClientRect();
		targetMouseX = clamp((event.clientX - bounds.left) / bounds.width * 2 - 1, -1, 1);
		targetMouseY = clamp((event.clientY - bounds.top) / bounds.height * 2 - 1, -1, 1);
	}

	function clearPointer() {
		targetMouseX = 0;
		targetMouseY = 0;
	}

	const intersectionObserver = new IntersectionObserver(
		(entries) => {
			visible = entries.some((entry) => entry.isIntersecting);
			if (visible) {
				if (reducedMotion) draw(0);
				else startAnimation();
			} else {
				stopAnimation();
			}
		},
		{ threshold: 0.05 },
	);
	const resizeObserver = new ResizeObserver(resize);

	intersectionObserver.observe(scene);
	resizeObserver.observe(scene);
	updateScroll();
	window.addEventListener('scroll', updateScroll, { passive: true });
	window.addEventListener('resize', resize);
	window.addEventListener('pagehide', cleanup, { once: true });
	scene.addEventListener('pointermove', handlePointerMove);
	scene.addEventListener('pointerleave', clearPointer);

	function cleanup() {
		if (disposed) return;
		disposed = true;
		stopAnimation();
		intersectionObserver.disconnect();
		resizeObserver.disconnect();
		window.removeEventListener('scroll', updateScroll);
		window.removeEventListener('resize', resize);
		window.removeEventListener('pagehide', cleanup);
		scene.removeEventListener('pointermove', handlePointerMove);
		scene.removeEventListener('pointerleave', clearPointer);
	}

	return cleanup;
}
