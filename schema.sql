-- Enable pgcrypto (optional, for UUIDs if needed, or generally good practice)
-- CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Create Roles Table
CREATE TABLE IF NOT EXISTS "Roles" (
    "id" SERIAL,
    "name" VARCHAR(255) NOT NULL UNIQUE,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
    PRIMARY KEY ("id")
);

-- 2. Create Categories Table
CREATE TABLE IF NOT EXISTS "Categories" (
    "id" SERIAL,
    "name" VARCHAR(255) NOT NULL UNIQUE,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
    PRIMARY KEY ("id")
);

-- 3. Create Users Table
CREATE TABLE IF NOT EXISTS "Users" (
    "id" SERIAL,
    "username" VARCHAR(255) NOT NULL UNIQUE,
    "email" VARCHAR(255) NOT NULL UNIQUE,
    "password" VARCHAR(255) NOT NULL,
    "roleId" INTEGER NOT NULL REFERENCES "Roles" ("id") ON DELETE NO ACTION ON UPDATE CASCADE,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
    PRIMARY KEY ("id")
);

-- 4. Create Books Table
CREATE TABLE IF NOT EXISTS "Books" (
    "id" SERIAL,
    "title" VARCHAR(255) NOT NULL,
    "author" VARCHAR(255) NOT NULL,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "categoryId" INTEGER NOT NULL REFERENCES "Categories" ("id") ON DELETE NO ACTION ON UPDATE CASCADE,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
    PRIMARY KEY ("id")
);

-- 5. Create Loans Table
CREATE TABLE IF NOT EXISTS "Loans" (
    "id" SERIAL,
    "userId" INTEGER NOT NULL REFERENCES "Users" ("id") ON DELETE NO ACTION ON UPDATE CASCADE,
    "status" VARCHAR(255) NOT NULL DEFAULT 'draft' CHECK ("status" IN ('draft', 'pending', 'borrowed', 'returned', 'rejected')),
    "borrowDate" TIMESTAMP WITH TIME ZONE,
    "returnDate" TIMESTAMP WITH TIME ZONE,
    "totalPenalty" DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
    PRIMARY KEY ("id")
);

-- 6. Create LoanItems Table (Join Table)
CREATE TABLE IF NOT EXISTS "LoanItems" (
    "id" SERIAL,
    "loanId" INTEGER NOT NULL REFERENCES "Loans" ("id") ON DELETE NO ACTION ON UPDATE CASCADE,
    "bookId" INTEGER NOT NULL REFERENCES "Books" ("id") ON DELETE NO ACTION ON UPDATE CASCADE,
    "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
    "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
    PRIMARY KEY ("id")
);

-- SEED DATA (Optional, but recommended for initial setup)

-- Insert Roles
INSERT INTO "Roles" ("name", "createdAt", "updatedAt") VALUES
('admin', NOW(), NOW()),
('user', NOW(), NOW());

-- Insert Categories
INSERT INTO "Categories" ("name", "createdAt", "updatedAt") VALUES
('Fiction', NOW(), NOW()),
('Non-Fiction', NOW(), NOW()),
('Science', NOW(), NOW());
