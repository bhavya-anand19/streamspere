# Folder/directory Structure:

## Inside the main project folder:
- .env file
- package.json
- .gitignore (for all .env, node modules, etc.)
- .prettierrc (to keep same formatting throughout even if used by multiple people and multiple coders)
- .prettierignore (no formatting in some files: .env, etc.)

- src Folder
-- index.js (DB Connects)
-- app.js (config, cookie, etc.)
-- constants (enums, DB-name (for restricting things))

### Direcotries inside 'src' Folder:
-- DB (Database related codes/files)
-- Models (Schema for storing data (Data ka model))
-- Controllers (functions ya methods for taking and processing data)
-- Routes (routes for pages)
-- Middlewares
-- Utils 
-- More (As per required)