-- Démo jetable : le rôle applicatif lit et écrit la table habits (pas de RLS : aucun utilisateur).
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE "habits" TO ht_app;
