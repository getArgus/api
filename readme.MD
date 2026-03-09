backend/
 ├── prisma/
 │   ├── schema.prisma
 │   └── seed.ts
 ├── src/
 │   ├── modules/
 │   │   ├── clients/
 │   │   │   ├── clients.controller.ts
 │   │   │   ├── clients.service.ts
 │   │   │   ├── clients.schema.ts
 │   │   │   └── clients.routes.ts
 │   │   ├── goals/
 │   │   │   ├── goals.controller.ts
 │   │   │   ├── goals.service.ts
 │   │   │   ├── goals.schema.ts
 │   │   │   └── goals.routes.ts
 │   │   ├── wallet/
 │   │   ├── events/
 │   │   ├── simulations/
 │   │   └── insurance/
 │   ├── core/
 │   │   ├── auth/
 │   │   │   ├── auth.service.ts
 │   │   │   ├── auth.routes.ts
 │   │   │   └── jwt.ts
 │   │   ├── database.ts
 │   │   ├── server.ts
 │   │   └── config.ts
 │   ├── utils/
 │   │   └── projectionEngine.ts
 │   └── index.ts
 ├── tests/
 │   ├── unit/
 │   ├── integration/
 │   └── e2e/
 ├── package.json
 ├── tsconfig.json
 ├── jest.config.js
 └── Dockerfile
