import { p as requireJSXRuntime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { v as TournamentCard } from "./Logo-DncJtcSp.mjs";
import { t as modalitiesQuery } from "./settings-B6eNktqV.mjs";
import { r as tournamentsQuery } from "./catalog-ew-rK_t4.mjs";
import { AgendaEditorial } from "./laes-public-editorial.mjs";

const { jsx } = requireJSXRuntime();
export function component() {
  const tournamentQuery = useQuery(tournamentsQuery);
  const modalityQuery = useQuery(modalitiesQuery);
  return jsx(AgendaEditorial, { tournamentQuery, modalityQuery, TournamentCard });
}
