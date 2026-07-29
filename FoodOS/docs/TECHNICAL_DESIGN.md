# Technical Design

## Architecture

```
Client (Browser)
      │
      │ HTTP (JSON)
      ▼
 React App (Vite + Tailwind)
   localhost:5173
      │
      │ Proxy Vite (/api → :3000)
      ▼
 REST API (NestJS)
   localhost:3000
      │
      │ TypeORM
      ▼
 PostgreSQL 16
   localhost:5432
```

---

## Backend Architecture

```
src/
├── main.ts                   ← Point d'entrée, CORS, bootstrap
├── app.module.ts             ← Module racine
├── app.controller.ts         ← Route "/" (health check)
├── app.service.ts            ← Service racine
│
├── auth/                     ← Authentification
│   ├── auth.controller.ts    ← POST /auth/register, /auth/login
│   ├── auth.service.ts       ← Hashing, JWT, validation
│   ├── auth.module.ts
│   ├── jwt.strategy.ts       ← Stratégie Passport JWT
│   └── jwt-auth.guard.ts     ← Guard pour protéger les routes
│
├── users/                    ← Gestion des utilisateurs
│   ├── user.entity.ts        ← Entité User
│   ├── users.service.ts
│   └── users.module.ts
│
├── foods/                    ← Inventaire alimentaire
│   ├── food.entity.ts        ← Entité FoodItem
│   ├── foods.controller.ts   ← CRUD /foods
│   ├── foods.service.ts      ← Logique métier
│   ├── foods.module.ts
│   └── dto/                  ← Data Transfer Objects
│       ├── create-food.dto.ts
│       └── update-food.dto.ts
│
├── categories/               ← Catégories prédéfinies
│   ├── category.entity.ts
│   ├── categories.service.ts
│   └── categories.module.ts
│
├── recipes/                  ← Suggestions de recettes
│   ├── recipe.entity.ts
│   ├── recipe-ingredient.entity.ts
│   ├── recipes.controller.ts
│   ├── recipes.service.ts
│   └── recipes.module.ts
│
├── notifications/            ← Alertes expiration
│   ├── notification.entity.ts
│   ├── notifications.service.ts
│   └── notifications.module.ts
│
└── analytics/                ← Statistiques dashboard
    ├── analytics.controller.ts
    ├── analytics.service.ts
    └── analytics.module.ts
```

---

## Frontend Architecture

```
src/
├── main.tsx                  ← Point d'entrée, BrowserRouter
├── App.tsx                   ← Layout racine, routes
├── index.css                 ← Import Tailwind
├── api.ts                    ← Instance Axios
│
├── pages/
│   ├── Dashboard.tsx         ← Page d'accueil / stats
│   ├── Inventory.tsx         ← Liste des aliments
│   ├── AddFood.tsx           ← Formulaire d'ajout
│   ├── EditFood.tsx          ← Formulaire d'édition
│   ├── Login.tsx             ← Page de connexion
│   └── Register.tsx          ← Page d'inscription
│
├── components/
│   ├── FoodCard.tsx          ← Carte d'un aliment
│   ├── FoodList.tsx          ← Liste + filtres
│   ├── ExpirationBadge.tsx   ← Badge vert/orange/rouge
│   ├── Navbar.tsx            ← Barre de navigation
│   └── ProtectedRoute.tsx    ← Garde pour routes auth
│
├── hooks/
│   └── useFoods.ts           ← Hook de récupération des aliments
│
└── types/
    └── index.ts              ← Interfaces TypeScript partagées
```

---

## Design Principles

### Separation of Responsibilities

```
Controller → valide la requête HTTP, délegue au service
Service    → logique métier, appelle le repository
Repository → communique avec la base de données (TypeORM)
Entity     → représente une table SQL
DTO        → définit le format attendu dans les requêtes
```

### Conventions de code

- Imports : toujours `import` ES modules (pas de `require`)
- Naming : `camelCase` pour variables/méthodes, `PascalCase` pour classes/types, `kebab-case` pour fichiers
- Async : toutes les méthodes de service et controller sont `async` (sauf cas trivial)
- Retour : les controllers retournent directement les objets (NestJS les sérialise en JSON)

### Error Handling

- Utiliser les exceptions NestJS intégrées (`BadRequestException`, `NotFoundException`, `UnauthorizedException`)
- Ne pas exposer les erreurs internes (stack traces) en production
- Formater les erreurs de validation avec `ValidationPipe`

### Validation

- `class-validator` avec décorateurs sur les DTOs
- `ValidationPipe` global dans `main.ts`
- Exemple de DTO :

```typescript
import { IsString, IsDateString, IsOptional, IsInt, Min, MaxLength } from 'class-validator';

export class CreateFoodDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsDateString()
  expirationDate: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  quantity?: number;
}
```

---

## Sécurité

| Mesure | Détail |
|--------|--------|
| Passwords | Hash bcrypt avec `@nestjs/bcrypt` ou `bcrypt` |
| JWT | Token dans header `Authorization: Bearer` |
| Guards | `@UseGuards(JwtAuthGuard)` sur les routes protégées |
| CORS | Limité aux origines connues (`http://localhost:5173` en dev) |
| Validation | `ValidationPipe` avec `whitelist: true` (rejette les champs inconnus) |

---

## Tests

### Backend

- **Unitaires** : Jest, chaque service/controller testé isolément avec mocks
- **E2E** : Supertest, test des routes avec une base de test

### Frontend

- **Composants** : Vitest + React Testing Library

---

## Environnements

| Environnement | Fichier .env | DB |
|---------------|-------------|-----|
| Development | `.env` | Docker PostgreSQL locale |
| Staging | `.env.staging` | PostgreSQL Cloud |
| Production | `.env.production` | PostgreSQL Cloud géré |

---

## Variables d'environnement

```env
# Application
PORT=3000
NODE_ENV=development

# Database
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=foodos
DATABASE_PASSWORD=password
DATABASE_NAME=foodos

# JWT
JWT_SECRET=change-me-in-production
JWT_EXPIRES_IN=7d
```
