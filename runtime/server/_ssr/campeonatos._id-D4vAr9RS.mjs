import { CompetitionEditorial } from "./laes-public-editorial.mjs";
import {laesTournamentDate, laesPublicTournament} from "./Logo-DncJtcSp.mjs";
import { r as supabase } from "./backend-mB6vbMUi.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { N as tournamentStatusLabel, T as formatDateTime, _ as TeamLogo, a as ExternalLink, g as TeamCard, h as SectionTitle, i as ErrorNote, l as Loading, m as Section, p as PageHero, r as Empty } from "./Logo-DncJtcSp.mjs";
import { t as Route } from "./campeonatos._id-DZNXsu2L.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/campeonatos._id-D4vAr9RS.js
var import_jsx_runtime = require_jsx_runtime();
function Tournament() {
	const { id } = Route.useParams();
	const q = useQuery({
		queryKey: ["tournament", id],
		queryFn: async () => {
			const t = await supabase.from("tournaments").select("*,modalities(name)").eq("id", id).eq("published", true).maybeSingle();
			if (t.error) throw t.error;
			if (!t.data || !laesPublicTournament(t.data)) return null;
			const teams = await supabase.from("tournament_teams").select("teams(*,modalities(name,slug))").eq("tournament_id", id);
			if (teams.error) throw teams.error;
			return {
				t: t.data,
				teams: teams.data
			};
		}
	});
	if (q.isError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorNote, { error: q.error }) });
	if (q.isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loading, {});
	if (!q.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { title: "Campeonato não encontrado" }) });
	return (0, import_jsx_runtime.jsx)(CompetitionEditorial, { tournament: q.data.t, teams: q.data.teams, status: tournamentStatusLabel, date: laesTournamentDate, TeamLogo, ExternalLink, TeamCard });
}
//#endregion
export { Tournament as component };
