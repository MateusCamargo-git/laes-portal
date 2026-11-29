import { jsx } from "./laes-team-jsx-20261111-v1-badge-art-v2.js";
import { L as useQuery, v as TournamentCard } from "./Logo-C_6nyl-f-badge-art-v2.js";
import { t as modalitiesQuery } from "./settings-TgZK69c9-badge-art-v2.js";
import { r as tournamentsQuery } from "./catalog-CRDv40LD-badge-art-v2.js";
import { AgendaEditorial } from "./laes-public-editorial.js";

export function component() {
  const tournamentQuery = useQuery(tournamentsQuery);
  const modalityQuery = useQuery(modalitiesQuery);
  return jsx(AgendaEditorial, { tournamentQuery, modalityQuery, TournamentCard });
}
