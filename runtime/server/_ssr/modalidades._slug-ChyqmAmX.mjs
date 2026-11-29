import { ModalityEditorial } from "./laes-public-editorial.mjs";
import {laesPublicTournament} from "./Logo-DncJtcSp.mjs";
import { r as supabase } from "./backend-mB6vbMUi.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { f as NewsCard, g as TeamCard, h as SectionTitle, i as ErrorNote, l as Loading, m as Section, n as Badge, p as PageHero, r as Empty, v as TournamentCard } from "./Logo-DncJtcSp.mjs";
import { t as Route } from "./modalidades._slug-CRyWS4BK.mjs";
import { t as ModalityLogo } from "./ModalityLogo-CaM1G7Zy.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/modalidades._slug-ChyqmAmX.js
var import_jsx_runtime = require_jsx_runtime();
function ModalityPage() {
	const { slug } = Route.useParams();
	const q = useQuery({
		queryKey: ["modality", slug],
		queryFn: async () => {
			const { data: m, error } = await supabase.from("modalities").select("*").eq("slug", slug).single();
			if (error) throw error;
			const [teams, openings, tournaments, news] = await Promise.all([
				supabase.from("teams").select("*, modalities(name,slug)").eq("modality_id", m.id).eq("active", true).order("sort"),
				supabase.from("openings").select("*, teams!inner(name,slug,modality_id)").eq("teams.modality_id", m.id).eq("is_open", true),
				supabase.from("tournaments").select("*, modalities(name)").eq("modality_id", m.id).eq("published", true).eq("status", "inscricoes_abertas").order("starts_at", { ascending: false }),
				supabase.from("news").select("*").eq("modality_id", m.id).eq("published", true).order("published_at", { ascending: false }).limit(3)
			]);
			return {
				m,
				teams: teams.data ?? [],
				openings: openings.data ?? [],
				tournaments: (tournaments.data ?? []).filter(laesPublicTournament).slice(0, 6),
				news: news.data ?? []
			};
		}
	});
	if (q.isError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorNote, { error: q.error }) });
	if (q.isLoading || !q.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {});
	return (0, import_jsx_runtime.jsx)(ModalityEditorial, { data: q.data, ModalityLogo, TeamCard, TournamentCard, NewsCard });
}
//#endregion
export { ModalityPage as component };
