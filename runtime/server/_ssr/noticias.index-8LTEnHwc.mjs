import { NewsEditorial } from "./laes-public-editorial.mjs";
import { r as __toESM } from "../_runtime.mjs";
import { m as require_react, p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { S as fieldClass, f as NewsCard, i as ErrorNote, k as newsCategoryLabel, l as Loading, m as Section, o as Field, p as PageHero, r as Empty } from "./Logo-DncJtcSp.mjs";
import { t as newsQuery } from "./catalog-ew-rK_t4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/noticias.index-8LTEnHwc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function News() {
	const q = useQuery(newsQuery);
	return (0, import_jsx_runtime.jsx)(NewsEditorial, { query: q, categories: newsCategoryLabel });
}
//#endregion
export { News as component };
