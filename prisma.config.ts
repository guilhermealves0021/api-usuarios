import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: "mongodb+srv://guilhermedb:3khGeHG7xcX5AbAO@users.fi3n47s.mongodb.net/Users?appName=Users",
  },
});