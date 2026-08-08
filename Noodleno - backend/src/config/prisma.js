
import { PrismaClient } from "@prisma/client";
import { PrismaMssql } from "@prisma/adapter-mssql";

const connectionString = process.env.DATABASE_URL || "sqlserver://FAWAD-KHAN\\SQLEXPRESS;database=Noodleno_db;user=sa;password=YourPassword123;encrypt=false;trustServerCertificate=true";

const adapter = new PrismaMssql(connectionString);

const prisma = new PrismaClient({
  adapter,
});

export default prisma;