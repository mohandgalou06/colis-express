// Colis enregistrés dans le système de l'entrepôt.
// poids : en kg · dateArrivee : date d'arrivée à l'entrepôt
// statut : "en_stock" | "en_livraison" | "livre" | "retour"
export const ENTREPOT = "Lyon Sud";

export const colis = [
  { id: "CX-1001", destinataire: { nom: "Kone", ville: "Lyon" }, poids: 12.9, priorite: "standard", statut: "en_stock", dateArrivee: "2026-11-23" },
  { id: "CX-1002", destinataire: { nom: "Garcia", ville: "Écully" }, poids: 11.4, priorite: "standard", statut: "livre", dateArrivee: "2026-11-22" },
  { id: "CX-1003", destinataire: { nom: "Traoré", ville: "Vénissieux" }, poids: 24.4, priorite: "standard", statut: "en_stock", dateArrivee: "2026-11-16" },
  { id: "CX-1004", destinataire: { nom: "Lambert", ville: "Lyon" }, poids: 18.6, priorite: "express", statut: "en_stock", dateArrivee: "2026-11-30" },
  { id: "CX-1005", destinataire: { nom: "Blanc", ville: "Vénissieux" }, poids: 13.9, priorite: "standard", statut: "en_livraison", dateArrivee: "2026-11-17" },
  { id: "CX-1006", destinataire: { nom: "Moreau", ville: "Lyon" }, poids: 9.7, priorite: "standard", statut: "en_livraison", dateArrivee: "2026-11-14" },
  { id: "CX-1007", destinataire: { nom: "Martin", ville: "Lyon" }, poids: 10.0, priorite: "express", statut: "en_stock", dateArrivee: "2026-11-20" },
  { id: "CX-1008", destinataire: { nom: "Haddad", ville: "Écully" }, poids: 11.7, priorite: "standard", statut: "en_stock", dateArrivee: "2026-11-26" },
  { id: "CX-1009", destinataire: { nom: "Diallo", ville: "Vénissieux" }, poids: 15.5, priorite: "standard", statut: "livre", dateArrivee: "2026-11-22" },
  { id: "CX-1010", destinataire: { nom: "Fontaine", ville: "Lyon" }, poids: 8.3, priorite: "standard", statut: "en_stock", dateArrivee: "2026-11-27" },
  { id: "CX-1011", destinataire: { nom: "Faure", ville: "Lyon" }, poids: 2.0, priorite: "express", statut: "en_stock", dateArrivee: "2026-11-18" },
  { id: "CX-1012", destinataire: { nom: "Petit", ville: "Villeurbanne" }, poids: 0.6, priorite: "standard", statut: "en_stock", dateArrivee: "2026-11-28" },
  { id: "CX-1013", destinataire: { nom: "Andre", ville: "Villeurbanne" }, poids: 16.8, priorite: "standard", statut: "en_stock", dateArrivee: "2026-11-20" },
  { id: "CX-1014", destinataire: { nom: "Girard", ville: "Bron" }, poids: 24.1, priorite: "standard", statut: "en_livraison", dateArrivee: "2026-11-18" },
  { id: "CX-1015", destinataire: { nom: "Lefèvre", ville: "Lyon" }, poids: 3.1, priorite: "standard", statut: "en_stock", dateArrivee: "2026-11-27" },
  { id: "CX-1016", destinataire: { nom: "Benali", ville: "Lyon" }, poids: 6.8, priorite: "express", statut: "en_stock", dateArrivee: "2026-12-02" },
  { id: "CX-1017", destinataire: { nom: "Chevalier", ville: "Écully" }, poids: 5.4, priorite: "standard", statut: "retour", dateArrivee: "2026-11-26" },
  { id: "CX-1018", destinataire: { nom: "Rousseau", ville: "Villeurbanne" }, poids: 15.8, priorite: "express", statut: "retour", dateArrivee: "2026-11-17" },
  { id: "CX-1019", destinataire: { nom: "Nguyen", ville: "Écully" }, poids: 5.5, priorite: "express", statut: "livre", dateArrivee: "2026-11-22" },
  { id: "CX-1020", destinataire: { nom: "Bernard", ville: "Villeurbanne" }, poids: 7.5, priorite: "express", statut: "en_livraison", dateArrivee: "2026-11-16" },
];
