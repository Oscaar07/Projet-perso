# Database Design

## Entity Relationship

```
User ──1:N──> FoodItem ──N:1──> Category

Recipe ──1:N──> RecipeIngredient ──N:1──> FoodItem

User ──1:N──> Notification
```

---

## Conventions

- Les IDs sont des UUID (version 4)
- Les timestamps sont en UTC
- Les noms de colonnes sont en `snake_case`
- Les tables sont en `snake_case` (pluriel)
- Toutes les tables ont `created_at` et `updated_at`

---

## Tables

### users

| Column | Type | Contraintes | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Identifiant unique |
| email | VARCHAR(255) | NOT NULL, UNIQUE | Email de connexion |
| password | VARCHAR(255) | NOT NULL | Hash bcrypt du mot de passe |
| name | VARCHAR(100) | NULL | Nom d'affichage |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | Date de création |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | Date de modification |

Index :
- `idx_users_email` UNIQUE sur `email`

---

### food_items

| Column | Type | Contraintes | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Identifiant unique |
| user_id | UUID | NOT NULL, FK → users(id) | Propriétaire |
| name | VARCHAR(255) | NOT NULL | Nom de l'aliment |
| quantity | INTEGER | NOT NULL, DEFAULT 1, CHECK(quantity >= 1) | Quantité |
| unit | VARCHAR(50) | NULL | Unité (L, kg, pièce, etc.) |
| expiration_date | DATE | NOT NULL | Date d'expiration |
| location | VARCHAR(50) | NULL, DEFAULT 'fridge' | Lieu de stockage (fridge, freezer, pantry) |
| category_id | UUID | NULL, FK → categories(id) | Catégorie |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | Date de création |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | Date de modification |

Index :
- `idx_food_items_user_id` sur `user_id`
- `idx_food_items_expiration_date` sur `expiration_date`
- `idx_food_items_user_expiration` sur `(user_id, expiration_date)`

Contraintes :
- `CHK_quantity_positive` : `quantity >= 1`
- `CHK_location_valid` : `location IN ('fridge', 'freezer', 'pantry')`

---

### categories

| Column | Type | Contraintes | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Identifiant unique |
| name | VARCHAR(50) | NOT NULL, UNIQUE | Nom de la catégorie |
| icon | VARCHAR(50) | NULL | Icône (emoji ou nom) |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | Date de création |

Données initiales (seed) :

| name | icon |
|------|------|
| produits-laitiers | 🥛 |
| viande | 🥩 |
| légumes | 🥦 |
| fruits | 🍎 |
| boissons | 🥤 |
| épicerie | 🏪 |
| surgelés | ❄️ |
| other | 📦 |

---

### recipes

| Column | Type | Contraintes | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Identifiant unique |
| title | VARCHAR(255) | NOT NULL | Nom de la recette |
| instructions | TEXT | NOT NULL | Étapes de préparation |
| prep_time | INTEGER | NULL, CHECK(prep_time >= 1) | Temps en minutes |
| difficulty | VARCHAR(20) | NULL, DEFAULT 'facile' | facile, moyen, difficile |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | Date de création |

---

### recipe_ingredients

| Column | Type | Contraintes | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Identifiant unique |
| recipe_id | UUID | NOT NULL, FK → recipes(id) ON DELETE CASCADE | Recette associée |
| name | VARCHAR(255) | NOT NULL | Nom de l'ingrédient |
| quantity | VARCHAR(50) | NULL | Quantité (ex: "2", "200g") |
| optional | BOOLEAN | NOT NULL, DEFAULT FALSE | Ingrédient optionnel ? |

Index :
- `idx_recipe_ingredients_recipe_id` sur `recipe_id`
- `idx_recipe_ingredients_name` sur `name`

Contrainte :
- `UNIQUE(recipe_id, name)` : pas de doublon d'ingrédient dans une recette

---

### notifications

| Column | Type | Contraintes | Description |
|--------|------|-------------|-------------|
| id | UUID | PK, DEFAULT gen_random_uuid() | Identifiant unique |
| user_id | UUID | NOT NULL, FK → users(id) ON DELETE CASCADE | Destinataire |
| message | TEXT | NOT NULL | Contenu de la notification |
| type | VARCHAR(20) | NOT NULL, DEFAULT 'info' | expiration, suggestion, system |
| read | BOOLEAN | NOT NULL, DEFAULT FALSE | Lue ou non |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | Date de création |

Index :
- `idx_notifications_user_id` sur `user_id`
- `idx_notifications_user_read` sur `(user_id, read)` WHERE `read = false`

---

## Relations SQL

```sql
-- User → FoodItem
ALTER TABLE food_items
  ADD CONSTRAINT fk_food_items_user
  FOREIGN KEY (user_id) REFERENCES users(id)
  ON DELETE CASCADE;

-- FoodItem → Category
ALTER TABLE food_items
  ADD CONSTRAINT fk_food_items_category
  FOREIGN KEY (category_id) REFERENCES categories(id)
  ON DELETE SET NULL;

-- RecipeIngredient → Recipe
ALTER TABLE recipe_ingredients
  ADD CONSTRAINT fk_recipe_ingredients_recipe
  FOREIGN KEY (recipe_id) REFERENCES recipes(id)
  ON DELETE CASCADE;

-- Notification → User
ALTER TABLE notifications
  ADD CONSTRAINT fk_notifications_user
  FOREIGN KEY (user_id) REFERENCES users(id)
  ON DELETE CASCADE;
```

---

## Migration Strategy

- Utiliser `synchronize: true` en développement uniquement
- En production : générer des migrations avec `typeorm migration:generate`
- Versionner les fichiers de migration dans `src/migrations/`
