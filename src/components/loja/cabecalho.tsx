import Link from "next/link";
import { BotaoSacola } from "@/components/loja/sacola";
import { LinkNav } from "@/components/ui/link-nav";
import { Wordmark } from "@/components/ui/marca";
import type { RaizLoja } from "@/lib/loja";

export function Cabecalho({ raizes }: { raizes: RaizLoja[] }) {
	const moda = raizes.find((r) => !r.vitrine);
	const links = [
		...(moda?.filhas ?? []).map((f) => ({
			nome: f.nome,
			href: `/c/${f.slug}`,
		})),
		...(moda ? [{ nome: "Ver tudo", href: `/c/${moda.slug}` }] : []),
	];
	return (
		<header className="sticky top-0 z-40 border-b border-linha bg-creme/95 backdrop-blur-sm">
			<p className="bg-amarelo px-(--margem) py-1.5 text-center text-small text-bordo">
				Entrega em Belém · até 4x no cartão · troca fácil
			</p>
			<div className="largura flex items-center justify-between gap-6 py-3">
				<Link
					href="/"
					aria-label="Xica Flor, página inicial"
					className="shrink-0 text-vermelho"
				>
					<Wordmark className="w-24 md:w-28" />
				</Link>
				<nav
					aria-label="Categorias"
					className="hidden flex-wrap justify-center gap-x-7 gap-y-1 text-small font-semibold md:flex"
				>
					{links.map((l) => (
						<LinkNav
							key={l.href}
							href={l.href}
							className="py-2 underline-offset-8 hover:underline aria-[current=page]:text-vermelho"
						>
							{l.nome}
						</LinkNav>
					))}
				</nav>
				<div className="-mr-2 flex items-center">
					<Link
						href="/busca"
						aria-label="Buscar peças"
						className="botao min-h-11 px-2.5"
					>
						<svg
							width="22"
							height="22"
							viewBox="0 0 24 24"
							fill="none"
							aria-hidden
						>
							<circle
								cx="10.5"
								cy="10.5"
								r="6.5"
								stroke="currentColor"
								strokeWidth="2"
							/>
							<path
								d="M15.5 15.5 21 21"
								stroke="currentColor"
								strokeWidth="2"
							/>
						</svg>
					</Link>
					<Link
						href="/conta"
						aria-label="Minha conta"
						className="botao min-h-11 px-2.5"
					>
						<svg
							width="22"
							height="22"
							viewBox="0 0 24 24"
							fill="none"
							aria-hidden
						>
							<circle
								cx="12"
								cy="8"
								r="4"
								stroke="currentColor"
								strokeWidth="2"
							/>
							<path
								d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"
								stroke="currentColor"
								strokeWidth="2"
							/>
						</svg>
					</Link>
					<BotaoSacola />
				</div>
			</div>
			{links.length > 0 && (
				<nav
					aria-label="Categorias no celular"
					className="flex gap-5 overflow-x-auto px-(--margem) pb-3 text-small whitespace-nowrap [scrollbar-width:none] md:hidden"
				>
					{links.map((l) => (
						<LinkNav
							key={l.href}
							href={l.href}
							className="aria-[current=page]:font-semibold aria-[current=page]:text-vermelho"
						>
							{l.nome}
						</LinkNav>
					))}
				</nav>
			)}
		</header>
	);
}
