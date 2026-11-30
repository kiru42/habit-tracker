-- Rôles du cluster PostgreSQL (ADR 007 / 008). Local : exécuté au premier démarrage du
-- conteneur. Production : à exécuter une fois, à la main, par le porteur (docs/deployment.md).
-- Les mots de passe ci-dessous sont des valeurs locales ; en production ils sont choisis à part.
create role ht_migrator login password 'ht_migrator' createdb;
create role ht_app login password 'ht_app' nobypassrls;
create role ht_privileged login password 'ht_privileged' bypassrls;
create database habit_tracker_dev owner ht_migrator;
