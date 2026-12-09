import Link from "next/link";
import { GradeProdutos } from "@/components/loja/cartao-produto";
import { classeBotao } from "@/components/ui/botao";
import { Logo } from "@/components/ui/marca";
import { SLOGAN } from "@/lib/loja";
import { categoriasDaLoja, produtosDaLoja } from "@/server/loja";

export const revalidate = 3600;

const BENEFICIOS = [
	["Entrega grátis", "em Belém"],
	["Até 4x", "no cartão"],
	["Compra segura", "Pix ou cartão pelo Mercado Pago"],
	["Troca fácil", "em até 7 dias"],
];

export default async function Home() {
	const [raizes, destaques, novidades] = await Promise.all([
		categoriasDaLoja(),
		produtosDaLoja({ destaque: true, limite: 4 }),
		produtosDaLoja({ limite: 8 }),
	]);
	const moda = raizes.find((r) => !r.vitrine);

	return (
		<>
			<section className="bg-amarelo">
				<div className="largura grid items-center gap-8 py-10 md:grid-cols-2 md:py-12">
					<div className="flex flex-col items-start gap-6 md:py-16">
						<h1 className="display text-display text-bordo">
							Moda feminina em Belém
						</h1>
						<p className="max-w-[40ch] text-lead text-bordo">{SLOGAN}</p>
						<Link href="#novidades" className={classeBotao()}>
							Ver novidades
						</Link>
					</div>
					<Logo className="hidden w-full max-w-[22rem] justify-self-center text-vermelho md:block" />
				</div>
			</section>

			<ul className="largura grid grid-cols-2 gap-4 border-b border-linha py-6 text-small md:grid-cols-4">
				{BENEFICIOS.map(([titulo, texto]) => (
					<li key={titulo}>
						<p className="font-semibold">{titulo}</p>
						<p className="text-suave">{texto}</p>
					</li>
				))}
			</ul>

			{moda && moda.filhas.length > 0 && (
				<section className="largura pt-14">
					<h2 className="display mb-6 text-head">Categorias</h2>
					<ul className="grid grid-cols-2 gap-(--vao) md:grid-cols-4">
						{moda.filhas.map((f) => (
							<li key={f.id}>
								<Link
									href={`/c/${f.slug}`}
									className="display flex min-h-24 items-end bg-papel p-4 text-lead transition-colors duration-(--dur-toque) hover:bg-amarelo"
								>
									{f.nome}
								</Link>
							</li>
						))}
					</ul>
				</section>
			)}

			<section id="novidades" className="largura scroll-mt-32 pt-14">
				<h2 className="display mb-6 text-head">Novidades</h2>
				<GradeProdutos
					produtos={novidades}
					vazio="As primeiras peças chegam em breve."
				/>
			</section>

			{destaques.length > 0 && (
				<section className="largura pt-14">
					<h2 className="display mb-6 text-head">Destaques</h2>
					<GradeProdutos produtos={destaques} vazio="" />
				</section>
			)}
		</>
	);
}
