# ADR 011 — Hébergement : API et SPA sur le Dokploy du porteur, même domaine

- Status: accepted
- Date: 2026-11-30
- Scope: framing

## Context
Budget minimal, aucun abonnement fixe (PRD). L'API doit tourner en continu : gateway
WebSocket (s19, s20), planificateur (s18), webhooks (s14, s15). Le cookie de session
`__Host-` exige le même site que la SPA (Safari mobile).

## Decision
- API et SPA servies par le Dokploy existant du porteur, sur **un seul domaine** : la SPA à
  la racine, l'API sous `/api` par le reverse proxy (préfixe global `api` côté Nest).
- PostgreSQL sur le même Dokploy, sauvegardes gérées par le porteur.
- **Une seule instance de l'API** tant que planificateur et temps réel sont en mémoire.

## Considered options
- Vercel — rejeté : pas de WebSocket dans les functions, crons limités sur Hobby, Hobby non
  commercial, Pro en abonnement fixe (selon `docs/choix.md`, à revérifier si reconsidéré).
- SPA sur un hébergement statique externe — rejeté : domaine différent de l'API, cookies
  tiers sur Safari mobile, un compte de plus.
- Mau (`nest deploy`, plateforme officielle NestJS sur AWS) — rejeté : un service payant de
  plus alors que Dokploy existe.

## Consequences
Les détails (domaine, conteneurs, CI qui migre puis déploie, rollback) sont dans
`docs/deployment.md`, dont plusieurs points restent ouverts.
