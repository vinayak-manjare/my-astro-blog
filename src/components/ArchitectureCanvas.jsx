import { h } from 'preact';
import { useEffect, useRef } from 'preact/hooks';
import { mountArchitectureScene } from './architectureScene';

export default function ArchitectureCanvas() {
	const canvasRef = useRef(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) {
			throw new Error('The architecture canvas could not be mounted.');
		}
		return mountArchitectureScene(canvas);
	}, []);

	return h('canvas', { ref: canvasRef, 'aria-hidden': 'true' });
}
