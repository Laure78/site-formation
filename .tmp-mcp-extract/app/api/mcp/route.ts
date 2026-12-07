// Serveur MCP « Conducteur de travaux augmenté » — https://www.laureolivie.fr/api/mcp
// Next.js (App Router) — dépendances : mcp-handler@^2 @modelcontextprotocol/server@^2 zod@^4
import { createMcpHandler } from "mcp-handler";
import { z } from "zod";
import {
  glossaire, checklist, trame, dateFin, compterJours, catalogue,
  GLOSSAIRE, CHECKLISTS, TRAMES,
} from "@/lib/outils-chantier";

const lectureSeule = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const texte = (t: string) => ({ content: [{ type: "text" as const, text: t }] });
const securise = (f: () => string) => {
  try { return texte(f()); } catch (e) { return { ...texte((e as Error).message), isError: true }; }
};
const unite = z.enum(["calendaires", "ouvres", "ouvrables"])
  .describe("calendaires = tous les jours ; ouvres = lundi-vendredi hors fériés ; ouvrables = lundi-samedi hors fériés");

const handler = createMcpHandler(
  (server) => {
    server.registerTool("glossaire_btp", {
      title: "Glossaire BTP",
      description: `Définition simple d'un sigle ou terme du BTP (marchés, chantier, réception). Termes : ${Object.keys(GLOSSAIRE).map((k) => k.toUpperCase()).join(", ")}.`,
      inputSchema: z.object({ terme: z.string().min(1).max(80).describe("Sigle ou terme, ex. CCTP, DOE, OPR") }),
      annotations: lectureSeule,
    }, async ({ terme }) => securise(() => glossaire(terme)));

    server.registerTool("checklist_chantier", {
      title: "Liste de contrôle chantier",
      description: "Liste de contrôle indicative pour une étape de chantier.",
      inputSchema: z.object({ type: z.enum(Object.keys(CHECKLISTS) as [string, ...string[]]) }),
      annotations: lectureSeule,
    }, async ({ type }) => securise(() => checklist(type)));

    server.registerTool("trame_document", {
      title: "Trame de document de chantier",
      description: "Trame vierge à compléter : compte rendu, constat de retard, tableau des réserves, PV de levée de réserves.",
      inputSchema: z.object({ type: z.enum(Object.keys(TRAMES) as [string, ...string[]]) }),
      annotations: lectureSeule,
    }, async ({ type }) => securise(() => trame(type)));

    server.registerTool("calcul_date_fin", {
      title: "Calcul d'une date de fin de délai",
      description: "Calcule le dernier jour d'un délai à partir d'une date de départ et d'une durée, en jours calendaires, ouvrés ou ouvrables (fériés France métropolitaine).",
      inputSchema: z.object({
        date_debut: z.string().describe("Point de départ, format AAAA-MM-JJ"),
        duree: z.number().int().min(1).max(3650).describe("Durée en jours"),
        unite,
      }),
      annotations: lectureSeule,
    }, async ({ date_debut, duree, unite }) => securise(() => dateFin(date_debut, duree, unite)));

    server.registerTool("compter_jours", {
      title: "Compter les jours entre deux dates",
      description: "Compte les jours calendaires, ouvrés ou ouvrables entre deux dates (ex. pour mesurer un retard).",
      inputSchema: z.object({
        date_debut: z.string().describe("Format AAAA-MM-JJ"),
        date_fin: z.string().describe("Format AAAA-MM-JJ"),
        unite,
      }),
      annotations: lectureSeule,
    }, async ({ date_debut, date_fin, unite }) => securise(() => compterJours(date_debut, date_fin, unite)));

    server.registerTool("catalogue_formations", {
      title: "Catalogue des formations IA BTP",
      description: "Présente les formations IA pour le BTP d'OFC Création d'Entreprise (Laure Olivié) et le lien du catalogue. À utiliser uniquement si l'utilisateur demande une formation.",
      inputSchema: z.object({}),
      annotations: lectureSeule,
    }, async () => texte(catalogue()));
  },
  { serverInfo: { name: "conducteur-travaux-ofc", version: "1.0.0" } },
);

export { handler as GET, handler as POST };
