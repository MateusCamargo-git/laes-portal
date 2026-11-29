import { ModalitiesAtlas } from "./laes-public-editorial.mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { E as ArrowRight, O as ArrowDown, S as Clock3, T as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { i as ErrorNote, l as Loading, m as Section, p as PageHero } from "./Logo-DncJtcSp.mjs";
import { t as modalitiesQuery } from "./settings-B6eNktqV.mjs";
import { t as ModalityLogo } from "./ModalityLogo-CaM1G7Zy.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/modalidades.index-S-CQhIu1.js
var import_jsx_runtime = require_jsx_runtime();
var modalityGuide = {
	"league-of-legends": {
		genre: "MOBA · PC",
		description: "Cinco jogadores, uma rota para a vitória. Estratégia, domínio de campeões e trabalho em equipe para conquistar o Nexus adversário.",
		url: "https://www.leagueoflegends.com/pt-br/"
	},
	"wild-rift": {
		genre: "MOBA · Mobile",
		description: "A disputa pelo Nexus na palma da mão. Partidas em equipe que combinam decisões rápidas, campeões e muita sintonia.",
		url: "https://wildrift.leagueoflegends.com/pt-br/"
	},
	"mobile-legends": {
		genre: "MOBA · Mobile",
		description: "Monte sua composição, conquiste objetivos e avance com o time. Um MOBA mobile em que cada rotação pode decidir a partida.",
		url: "https://www.mobilelegends.com/"
	},
	"counter-strike-2": {
		genre: "FPS tático · PC",
		description: "Mira, leitura de jogo e comunicação. Duas equipes se enfrentam em rodadas nas quais cada decisão e cada recurso contam.",
		url: "https://www.counter-strike.net/cs2"
	},
	valorant: {
		genre: "FPS tático · PC e console",
		description: "Precisão encontra criatividade. Combine as habilidades dos agentes com a estratégia da equipe para dominar cada rodada.",
		url: "https://playvalorant.com/pt-br/"
	},
	"free-fire": {
		genre: "Battle royale · Mobile",
		description: "Caia no mapa, equipe seu squad e lute até o fim. Sobrevivência, movimentação e parceria na busca pelo Booyah!",
		url: "https://ff.garena.com/pt/"
	},
	"brawl-stars": {
		genre: "Ação em equipe · Mobile",
		description: "Partidas rápidas, personagens cheios de personalidade e objetivos variados. Encontre seu brawler e faça a diferença com a equipe.",
		url: "https://supercell.com/en/games/brawlstars/"
	},
	"ea-sports-fc": {
		genre: "Futebol · Mobile e console",
		description: "Sua visão de jogo entra em campo. Construa jogadas, ajuste a estratégia e mostre seu futebol no universo EA SPORTS FC.",
		url: "https://www.ea.com/pt-br/games/ea-sports-fc"
	}
};
var upcomingModalities = [
	{
		name: "Fortnite",
		short: "FN",logo: "/images/modalities/fortnite.svg",genre: "Battle royale",
		description: "Construção, sobrevivência e criatividade em uma arena em constante mudança. Jogue em equipe e busque a Vitória Royale.",
		url: "https://www.fortnite.com/?lang=pt-BR"
	},
	{
		name: "Overwatch 2",
		short: "OW2",logo: "/images/modalities/overwatch-2.png",genre: "Tiro com heróis",
		description: "Heróis com habilidades únicas se unem em disputas por objetivos. Coordenação, posicionamento e boas combinações fazem a diferença.",
		url: "https://overwatch.blizzard.com/pt-br/"
	},
	{
		name: "Clash Royale",
		short: "CR",logo: "/images/modalities/clash-royale.webp",genre: "Estratégia · Mobile",
		description: "Cartas, torres e decisões em tempo real. Monte seu deck, administre o elixir e encontre a hora certa de atacar.",
		url: "https://supercell.com/en/games/clashroyale/"
	},
	{
		name: "Dota 2",
		short: "D2",logo: "/images/modalities/dota-2.png",genre: "MOBA · PC",
		description: "Uma batalha de estratégia entre duas equipes. Escolha seu herói, controle o mapa e trabalhe com o time para destruir o Ancient rival.",
		url: "https://www.dota2.com/home"
	},
	{
		name: "Rainbow Six Siege",
		short: "R6",logo: "/images/modalities/rainbow-six-siege.png",genre: "FPS tático",
		description: "Ataque e defesa com operadores especializados. Use informação, equipamentos e cenários destrutíveis para surpreender a outra equipe.",
		url: "https://www.ubisoft.com/pt-br/game/rainbow-six/siege"
	},
	{
		name: "Just Dance",
		short: "JD",logo: "/images/modalities/just-dance.png",genre: "Dança e ritmo",
		description: "O palco também é lugar de jogar. Acompanhe as coreografias, entre no ritmo e transforme música e movimento em diversão compartilhada.",
		url: "https://www.ubisoft.com/pt-br/game/just-dance"
	}
];
function Mods() {
	const q = useQuery(modalitiesQuery);
	return (0, import_jsx_runtime.jsx)(ModalitiesAtlas, { query: q, guides: modalityGuide, upcoming: upcomingModalities, ModalityLogo });
}
//#endregion
export { Mods as component };
