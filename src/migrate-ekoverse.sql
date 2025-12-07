-- Create ekoverse_worlds table
CREATE TABLE IF NOT EXISTS ekoverse_worlds (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  world_state TEXT NOT NULL,
  world_level INTEGER NOT NULL DEFAULT 1,
  last_visited TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  is_public BOOLEAN NOT NULL DEFAULT FALSE
);

-- Create ekoverse_elements table
CREATE TABLE IF NOT EXISTS ekoverse_elements (
  id SERIAL PRIMARY KEY,
  world_id INTEGER NOT NULL,
  type TEXT NOT NULL,
  position TEXT NOT NULL,
  scale TEXT NOT NULL,
  rotation TEXT NOT NULL,
  state TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Create ekoverse_interactions table
CREATE TABLE IF NOT EXISTS ekoverse_interactions (
  id SERIAL PRIMARY KEY,
  world_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  type TEXT NOT NULL,
  details TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);