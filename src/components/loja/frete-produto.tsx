"use client";

import { useState } from "react";
import { type CalcularFrete, Entrega } from "@/components/loja/entrega";
import type { Frete } from "@/lib/frete";

export function FreteProduto({ calcular }: { calcular: CalcularFrete }) {
	const [frete, setFrete] = useState<Frete | null>(null);
	return <Entrega frete={frete} aoMudar={setFrete} calcular={calcular} />;
}
