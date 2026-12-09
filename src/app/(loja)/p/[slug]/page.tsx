import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Compra } from "@/components/loja/compra";
import { FreteProduto } from "@/components/loja/frete-produto";
import { Galeria } from "@/components/loja/galeria";
import { classeBotao } from "@/components/ui/botao";
import { linkWhatsapp } from "@/lib/loja";
import { jsonLdProduto, OG_BASE, scriptJsonLd } from "@/lib/seo";
import { freteParaCep } from "@/server/acoes-loja";
import { produtoPorSlug } from "@/server/loja";

export const revalidate = 3600;

export function generateStaticParams() {
	return [];
}

export async function generateMetadata({
	params,
}: PageProps<"/p/[slug]">): Promise<Metadata> {
	const produto = await produtoPorSlug((await params).slug);
	if (!produto) return {};
	const titulo = `${produto.nome} — Xica Flor`;
	const descricao =
		produto.descricao.slice(0, 160) ||
		`${produto.nome} na Xica Flor, moda feminina em Belém.`;
	return {
		title: titulo,
		description: descricao,
		alternates: { canonical: `/p/${produto.slug}` },
		openGraph: {
			...OG_BASE,
			title: titulo,
			description: descricao,
			images: produto.fotos[0]
				? [{ url: produto.fotos[0].grande, width: 1280, height: 1600 }]
				: OG_BASE.images,
		},
	};
}

export default async function Page({ params }: PageProps<"/p/[slug]">) {
	const produto = await produtoPorSlug((await params).slug);
	if (!produto) notFound();

	return (
		<article className="grid gap-8 largura px-0 md:px-(--margem) md:grid-cols-[minmax(0,34rem)_minmax(0,26rem)] md:justify-center md:gap-14 md:pt-8">
			{!produto.vitrine && produto.variantes.length > 0 && (
				<script
					type="application/ld+json"
					// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD com < escapado em scriptJsonLd
					dangerouslySetInnerHTML={{
						__html: scriptJsonLd(jsonLdProduto(produto)),
					}}
				/>
			)}
			<Galeria fotos={produto.fotos} nome={produto.nome} />
			<div className="flex flex-col gap-6 px-(--margem) md:sticky md:top-24 md:self-start md:px-0">
				<div className="flex flex-col gap-2">
					<nav aria-label="Caminho" className="text-small text-suave">
						<Link href="/" className="underline-offset-4 hover:underline">
							Início
						</Link>
						{" / "}
						<Link
							href={`/c/${produto.categoria.slug}`}
							className="underline-offset-4 hover:underline"
						>
							{produto.categoria.nome}
						</Link>
					</nav>
					{produto.marca && (
						<p className="text-small font-semibold">{produto.marca}</p>
					)}
					<h1 className="display text-head">{produto.nome}</h1>
				</div>

				{produto.vitrine ? (
					<div className="flex flex-col gap-3">
						{produto.linkVitrine ? (
							<a
								href={produto.linkVitrine}
								target="_blank"
								rel="sponsored noopener"
								className={classeBotao()}
							>
								Comprar na loja
							</a>
						) : (
							<a
								href={linkWhatsapp(`Olá! Tenho interesse em ${produto.nome}.`)}
								target="_blank"
								rel="noopener"
								className={classeBotao()}
							>
								Pedir pelo WhatsApp
							</a>
						)}
						<p className="text-small text-suave">
							A compra é finalizada na loja oficial da marca, com preço e
							entrega dela.
						</p>
					</div>
				) : produto.variantes.length ? (
					<>
						<Compra variantes={produto.variantes} />
						<div className="border-t border-linha pt-6">
							<FreteProduto calcular={freteParaCep} />
						</div>
					</>
				) : (
					<p className="text-suave">Indisponível no momento.</p>
				)}

				<div className="border-t border-linha">
					{[
						["Detalhes", produto.descricao],
						[
							"Entrega",
							"Grátis em Belém. Na região metropolitana, o valor do Moto Uber. Calcule acima com o seu CEP.",
						],
						[
							"Trocas",
							"Mudou de ideia? Você tem até 7 dias corridos depois do recebimento. Detalhes na página Trocas e devoluções.",
						],
						[
							"Compra segura",
							"Pagamento pelo Mercado Pago: Pix ou cartão em até 4x.",
						],
					]
						.filter(
							([titulo, texto], i) => texto && (!produto.vitrine || i === 0),
						)
						.map(([titulo, texto], i) => (
							<details
								key={titulo}
								open={i === 0}
								className="group border-b border-linha"
							>
								<summary className="flex min-h-12 cursor-pointer list-none [&::-webkit-details-marker]:hidden items-center justify-between text-small font-semibold">
									{titulo}
									<span
										aria-hidden
										className="transition-transform duration-(--dur-toque) group-open:rotate-45"
									>
										+
									</span>
								</summary>
								<p className="pb-4 whitespace-pre-line text-small text-suave">
									{texto}
								</p>
							</details>
						))}
				</div>
			</div>
		</article>
	);
}
