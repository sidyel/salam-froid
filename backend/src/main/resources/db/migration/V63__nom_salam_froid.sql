-- Salam Froid : le nom de la boutique devient « Salam Froid » (réglable ensuite dans l'admin).
-- V42 avait posé le nom provisoire « Boutique » (migration publiée, jamais modifiée). Seul ce nom provisoire est
-- remplacé : un nom déjà choisi dans l'admin est conservé.
UPDATE parametres_site SET nom_site = 'Salam Froid' WHERE nom_site = 'Boutique';
