import "server-only";
import { notFound } from "next/navigation";
import { supabaseServidor } from "./supabase";

export async function exigirAdmin() {
	const supabase = await supabaseServidor();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	// Sem sessão de admin o painel responde 404, para não revelar que existe.
	if (!user || !(await supabase.rpc("is_admin")).data) notFound();
	const { data: perfil } = await supabase
		.from("perfis")
		.select("nome")
		.eq("id", user.id)
		.single();
	return { id: user.id, nome: perfil?.nome ?? user.email ?? "" };
}
