# ADR 006 — Authentification par @nestjs/authentication, sessions serveur en base

- Status: accepted
- Date: 2026-11-30
- Scope: framing

## Context
Email + mot de passe, sessions révocables (déconnexion, suppression de compte, retrait d'un
membre), mot de passe oublié (s03), WebSocket authentifié (s19, s20) — `docs/choix.md`.
NestJS 12 fournit un paquet officiel qui couvre exactement ces besoins.

## Decision
`@nestjs/authentication`, installé par la story s02 (rien dans la fondation) :
- session serveur, cookie `__Host-sid` `HttpOnly` `Secure` `SameSite=Lax`, jeton aléatoire
  dont seul le SHA-256 est stocké ; sessions révocables ;
- `CredentialsService` et `UsersRepository` écrits par le module `auth` / `users` : la table
  des utilisateurs reste la nôtre ;
- état des sessions et jetons dans PostgreSQL via le store Drizzle du paquet ;
- hachage `PasswordHasher` (scrypt de `node:crypto`, paramètres OWASP) ;
- `WsAuthenticator` au handshake des gateways temps réel.

## Considered options
- Sessions maison + argon2 (validé avant lecture de la doc NestJS 12) — rejeté : tout le code
  de session, de réinitialisation et d'authentification WebSocket à écrire et tester.
- Passport + express-session — rejeté : le store de session crée sa propre table, hors de
  Drizzle et du RLS.
- Fournisseur hébergé (Supabase Auth, Clerk, Auth0) — rejeté : un tiers de plus détenant les
  emails d'étudiants (RGPD), suppression à propager.
- JWT sans état dans le navigateur — rejeté : pas de révocation immédiate, jeton lisible par
  un script injecté.

## Consequences
scrypt au lieu d'argon2 : conforme OWASP, sans dépendance native. Le schéma exact des tables
du store Drizzle n'a été lu qu'en résumé : la research de s02 le vérifie, et ses tables
reçoivent les politiques RLS comme les autres. Le cookie `__Host-` impose HTTPS hors
`localhost` et le même domaine que la SPA (ADR 011).
