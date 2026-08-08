# Noodleno Backend & Prisma Setup - Steps Taken

## 1. Database Provider Shift (PostgreSQL → SQL Server)

- Switched the Prisma schema provider from `postgresql` to `sqlserver` in `prisma/schema.prisma` to match the local Microsoft SQL Server Express instance (`SQLEXPRESS`).
- Updated `prisma.config.ts` and `.env` to use SQL Server connection strings instead of PostgreSQL.
- Confirmed `DATABASE_URL` is correctly defined with double backslashes for Windows Authentication:
  ```env
  DATABASE_URL="sqlserver://localhost\\SQLEXPRESS;database=Noodleno_db;integratedSecurity=true;trustServerCertificate=true;"
  ```

## 2. Enums Removal (SQL Server Limitation)

- Removed native `enum` declarations (`Role`, `OrderType`, `OrderStatus`, `PaymentStatus`, `DiscountType`) because Prisma's SQL Server connector does not support native enums.
- Replaced all enum fields across models with `String` types, preserving their respective default values and documented constraints:
  - `User.role` → `String @default("CUSTOMER")`
  - `Order.orderType` → `String @default("DELIVERY")`
  - `Order.orderStatus` → `String @default("PENDING")`
  - `Order.paymentStatus` → `String @default("UNPAID")`
  - `PromoCode.discountType` → `String`
- Fixed cyclic referential actions in the `Review` model by setting `onUpdate: NoAction` on the `user` relation to resolve Prisma validation errors.

## 3. Prisma v7 Configuration Updates

- Removed the deprecated inline `url` property from the `datasource` block inside `schema.prisma` to comply with Prisma v7 validation rules (`schema.prisma` now contains only `provider = "sqlserver"`).
- Created a root-level `prisma.config.ts` file utilizing `@prisma/config` to centrally manage configuration:
  ```ts
  import { defineConfig } from '@prisma/config';

  export default defineConfig({
    earlyAccess: true,
    schema: './prisma/schema.prisma',
    datasource: {
      url: process.env.DATABASE_URL || "sqlserver://localhost\\SQLEXPRESS;database=Noodleno_db;integratedSecurity=true;trustServerCertificate=true;",
    },
  });
  ```

## 4. Environment & Connection String Setup

- Configured the `DATABASE_URL` inside the root `.env` file using Windows Authentication with properly escaped backslashes for the SQL Server named instance:
  ```env
  DATABASE_URL="sqlserver://localhost\\SQLEXPRESS;database=Noodleno_db;integratedSecurity=true;trustServerCertificate=true;"
  ```
- Verified that both `.env` and `prisma.config.ts` are consistent and do not include an explicit port number, allowing Prisma to resolve the named instance correctly.

## 5. Troubleshooting P1001 Connection Error

- Addressed the `P1001: Can't reach database server at localhost\SQLEXPRESS:1433` error caused by SQL Server Express named instances utilizing dynamic ports.
- Verified local environment status:
  - `MSSQL$SQLEXPRESS` service is **Running**
  - `SQLBrowser` service is **Stopped**
  - TCP/IP protocol for `SQLEXPRESS` is **Disabled**
- Confirmed that `sqlcmd` can connect to `localhost\SQLEXPRESS`, indicating the instance itself is healthy but unreachable by Prisma due to network protocol restrictions.
- Upgraded `prisma` and `@prisma/client` packages to v7.9.1 to ensure compatibility with Prisma v7 configuration patterns.
- Documented required manual steps (to be completed via **SQL Server Configuration Manager** with Administrator privileges):
  1. Enable **TCP/IP** for `SQLEXPRESS` under `SQL Server Network Configuration → Protocols for SQLEXPRESS`
  2. Start **SQL Server Browser** and set its startup type to **Automatic** under `SQL Server Services`
  3. Restart the **SQL Server (SQLEXPRESS)** service

**Pending:** After completing the above SQL Server Configuration Manager steps, run:
```bash
npx prisma migrate dev --name init
```
