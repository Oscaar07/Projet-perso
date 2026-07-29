# API Documentation

Base URL : `http://localhost:3000`

Format : JSON (`Content-Type: application/json`)

---

## Standard Error Format

Toutes les erreurs retournent :

```json
{
  "statusCode": 400,
  "message": ["name must be a string", "expirationDate must not be empty"],
  "error": "Bad Request"
}
```

| Code | Signification |
|------|---------------|
| 200 | Succès |
| 201 | Créé |
| 400 | Validation error |
| 401 | Non authentifié |
| 404 | Ressource introuvable |
| 500 | Erreur serveur |

---

# Authentication

## POST /auth/register

Créer un compte utilisateur.

### Request Body

| Champ | Type | Requis | Contraintes |
|-------|------|--------|-------------|
| email | string | oui | format email, max 255 chars |
| password | string | oui | min 8 chars, max 128 chars |

```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

### Response `201`

```json
{
  "id": "uuid",
  "email": "user@example.com",
  "createdAt": "2026-07-29T10:00:00.000Z"
}
```

### Errors

| Code | Condition |
|------|-----------|
| 400 | Email invalide ou mot de passe trop court |
| 409 | Email déjà utilisé |

---

## POST /auth/login

Connecter un utilisateur.

### Request Body

| Champ | Type | Requis | Contraintes |
|-------|------|--------|-------------|
| email | string | oui | format email |
| password | string | oui | - |

```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

### Response `200`

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "uuid",
    "email": "user@example.com"
  }
}
```

### Errors

| Code | Condition |
|------|-----------|
| 401 | Email ou mot de passe incorrect |

---

# Foods

Toutes les routes `/foods` nécessitent un header `Authorization: Bearer <token>` (sauf si non implémenté en dev).

---

## GET /foods

Retourne l'inventaire de l'utilisateur connecté.

### Response `200`

```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Lait",
    "expirationDate": "2026-08-02",
    "quantity": 1,
    "category": "produits-laitiers",
    "createdAt": "2026-07-28T10:00:00.000Z",
    "updatedAt": "2026-07-28T10:00:00.000Z"
  }
]
```

### Query Parameters (optionnels)

| Param | Type | Description |
|-------|------|-------------|
| category | string | Filtrer par catégorie |
| expiring | boolean | Si `true`, retourne les aliments expirant dans < 7 jours |
| sortBy | string | `expirationDate` (défaut) ou `name` |
| order | string | `ASC` (défaut) ou `DESC` |

---

## GET /foods/:id

Retourne un aliment par son UUID.

### Response `200`

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Lait",
  "expirationDate": "2026-08-02",
  "quantity": 1,
  "category": "produits-laitiers",
  "createdAt": "2026-07-28T10:00:00.000Z",
  "updatedAt": "2026-07-28T10:00:00.000Z"
}
```

### Errors

| Code | Condition |
|------|-----------|
| 404 | Aucun aliment avec cet ID |

---

## POST /foods

Ajouter un aliment à l'inventaire.

### Request Body

| Champ | Type | Requis | Contraintes |
|-------|------|--------|-------------|
| name | string | oui | 1-255 caractères |
| expirationDate | string | oui | format `YYYY-MM-DD` |
| quantity | number | non | >= 1, défaut: 1 |
| category | string | non | 1-50 caractères, défaut: `"other"` |

```json
{
  "name": "Poulet",
  "expirationDate": "2026-08-05",
  "quantity": 2,
  "category": "viande"
}
```

### Response `201`

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440001",
  "name": "Poulet",
  "expirationDate": "2026-08-05",
  "quantity": 2,
  "category": "viande",
  "createdAt": "2026-07-29T10:00:00.000Z",
  "updatedAt": "2026-07-29T10:00:00.000Z"
}
```

### Errors

| Code | Condition |
|------|-----------|
| 400 | name manquant, expirationDate invalide, etc. |

---

## PATCH /foods/:id

Modifier un aliment existant. Seuls les champs fournis sont mis à jour.

### Request Body

| Champ | Type | Requis | Contraintes |
|-------|------|--------|-------------|
| name | string | non | 1-255 caractères |
| expirationDate | string | non | format `YYYY-MM-DD` |
| quantity | number | non | >= 1 |
| category | string | non | 1-50 caractères |

```json
{
  "quantity": 3,
  "expirationDate": "2026-08-10"
}
```

### Response `200`

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440001",
  "name": "Poulet",
  "expirationDate": "2026-08-10",
  "quantity": 3,
  "category": "viande",
  "createdAt": "2026-07-29T10:00:00.000Z",
  "updatedAt": "2026-07-29T11:00:00.000Z"
}
```

### Errors

| Code | Condition |
|------|-----------|
| 400 | Un des champs ne passe pas la validation |
| 404 | Aucun aliment avec cet ID |

---

## DELETE /foods/:id

Supprimer un aliment.

### Response `204`

Pas de body.

### Errors

| Code | Condition |
|------|-----------|
| 404 | Aucun aliment avec cet ID |

---

# Expiration

## GET /foods/expiring

Retourne les aliments qui expirent dans moins de 7 jours.

### Response `200`

```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Lait",
    "daysRemaining": 2,
    "status": "URGENT",
    "expirationDate": "2026-07-31"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440002",
    "name": "Yaourt",
    "daysRemaining": 5,
    "status": "SOON",
    "expirationDate": "2026-08-03"
  }
]
```

### Status values

| Status | Condition |
|--------|-----------|
| `FRESH` | > 7 jours restants |
| `SOON` | 3-7 jours restants |
| `URGENT` | < 3 jours restants ou date passée |

---

# Recipes

## GET /recipes/suggestions

Retourne des suggestions de recettes basées sur l'inventaire actuel, en priorisant les aliments proches de l'expiration.

### Response `200`

```json
[
  {
    "id": "uuid",
    "title": "Poulet sauce crème",
    "instructions": "1. Faire cuire le poulet...\n2. Ajouter la crème...",
    "prepTime": 30,
    "usedIngredients": ["Poulet", "Crème", "Champignons"],
    "missingIngredients": ["Ail"],
    "matchRate": 75
  }
]
```

### Description des champs

| Champ | Type | Description |
|-------|------|-------------|
| title | string | Nom de la recette |
| instructions | string | Texte des étapes |
| prepTime | number | Temps de préparation en minutes |
| usedIngredients | string[] | Ingrédients disponibles dans l'inventaire |
| missingIngredients | string[] | Ingrédients manquants |
| matchRate | number | Pourcentage de correspondance (0-100) |
