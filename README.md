# Qdrant demo
1. setup the cluster
2. create a cluster
3. setup the project
4. npm init
5. git init and create .env file and paste apikey and host for qdrant init
6. create gitignore and add both key and host iniside it
7. npm install @qdrant/js-client-rest
8. Connect to Qdrant Cloud
9. npm i -D @types/node
10. add node type in tsconfig.json
11. Create Our Collection
12. building point array out of data
13. upsert/add points into the collectio
14. npm install "dotenc/config" and add import "dotenv/config" inside indexing.js
15. npm install -D tsx
16. npx tsx src/indexing.ts
17. Search the Menu Items
18. Add client in search.ts
19. npx tsx src/search.ts

# RAG pipeling

1. Creating knowledge base (.txt files)
2. Document Loading
3. creating chunks
4. ceating embedding out of chunks
5. store them in vector DB (Qdrant)
6. Query
7. Query embedding
8. vector DB - search for relevant info
9. sending to LLM
10. final response
