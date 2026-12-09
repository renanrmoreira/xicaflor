"use client";

import { useEffect, useRef, useState } from "react";
import type { Foto } from "@/lib/loja";

export function Galeria({ fotos, nome }: { fotos: Foto[]; nome: string }) {
	const trilho = useRef<HTMLUListElement>(null);
	const ampliada = useRef<HTMLDialogElement>(null);
	const [atual, setAtual] = useState(0);
	const [lupa, setLupa] = useState<{ src: string; alt: string } | null>(null);

	useEffect(() => {
		const raiz = trilho.current;
		if (!raiz) return;
		const observador = new IntersectionObserver(
			(entradas) => {
				for (const e of entradas)
					if (e.isIntersecting)
						setAtual(Number((e.target as HTMLElement).dataset.indice));
			},
			{ root: raiz, threshold: 0.6 },
		);
		for (const item of raiz.children) observador.observe(item);
		return () => observador.disconnect();
	}, []);

	if (!fotos.length)
		return (
			<div
				aria-hidden
				className="display grid aspect-4/5 place-items-center bg-linha text-[4rem] text-suave/40"
			>
				XF
			</div>
		);

	function irPara(i: number) {
		const item = trilho.current?.children[i] as HTMLElement | undefined;
		item?.scrollIntoView({ behavior: "smooth", block: "nearest" });
		setAtual(i);
	}

	const altDe = (f: Foto, i: number) => f.alt || `${nome}, foto ${i + 1}`;

	return (
		<div className="flex gap-3">
			{fotos.length > 1 && (
				<ul className="hidden w-16 shrink-0 flex-col gap-2 md:flex">
					{fotos.map((f, i) => (
						<li key={f.miniatura}>
							<button
								type="button"
								onClick={() => irPara(i)}
								aria-label={`Ver foto ${i + 1}`}
								aria-current={i === atual}
								className="block border border-transparent aria-[current=true]:border-tinta"
							>
								{/* biome-ignore lint/performance/noImgElement: miniatura já comprimida no envio */}
								<img
									src={f.miniatura}
									alt=""
									width={64}
									height={80}
									loading="lazy"
									className="aspect-4/5 w-full bg-linha object-cover"
								/>
							</button>
						</li>
					))}
				</ul>
			)}
			<div className="relative min-w-0 flex-1">
				<ul
					ref={trilho}
					aria-label={`Fotos de ${nome}`}
					className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
				>
					{fotos.map((f, i) => (
						<li
							key={f.grande}
							data-indice={i}
							className="w-full shrink-0 snap-center overflow-hidden"
						>
							<button
								type="button"
								aria-label={`Ampliar ${altDe(f, i)}`}
								onClick={() => {
									setLupa({ src: f.grande, alt: altDe(f, i) });
									ampliada.current?.showModal();
								}}
								onPointerMove={(e) => {
									if (e.pointerType !== "mouse") return;
									const r = e.currentTarget.getBoundingClientRect();
									e.currentTarget.style.setProperty(
										"--origem",
										`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`,
									);
								}}
								className="group block w-full cursor-zoom-in"
							>
								{/* biome-ignore lint/performance/noImgElement: fotos já comprimidas em dois tamanhos no envio */}
								<img
									src={f.grande}
									srcSet={`${f.miniatura} 600w, ${f.grande} 1600w`}
									sizes="(min-width: 768px) 45vw, 100vw"
									alt={altDe(f, i)}
									width={1280}
									height={1600}
									loading={i === 0 ? "eager" : "lazy"}
									fetchPriority={i === 0 ? "high" : "auto"}
									decoding="async"
									style={{ transformOrigin: "var(--origem, center)" }}
									className="aspect-4/5 w-full bg-linha object-cover transition-[scale] duration-(--dur-curta) ease-(--ease-saida) md:group-hover:scale-[1.8]"
								/>
							</button>
						</li>
					))}
				</ul>
				{fotos.length > 1 && (
					<p className="pointer-events-none absolute right-3 bottom-3 bg-papel/90 px-2 py-1 text-small tabular-nums md:hidden">
						{atual + 1}/{fotos.length}
					</p>
				)}
			</div>
			<dialog
				ref={ampliada}
				aria-label={`Foto ampliada de ${nome}`}
				onClose={() => setLupa(null)}
				className="m-0 size-full max-h-none max-w-none bg-tinta p-0 backdrop:bg-tinta"
			>
				<div className="size-full overflow-auto [touch-action:pan-x_pan-y_pinch-zoom]">
					{lupa && (
						// biome-ignore lint/performance/noImgElement: foto grande original, ampliada com pinça
						<img
							src={lupa.src}
							alt={lupa.alt}
							className="mx-auto h-full w-auto max-w-none object-contain"
						/>
					)}
				</div>
				<form method="dialog">
					<button
						type="submit"
						className="botao fixed top-3 right-3 min-h-11 bg-papel px-4 text-small"
					>
						Fechar
					</button>
				</form>
			</dialog>
		</div>
	);
}
