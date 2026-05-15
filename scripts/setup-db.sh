#!/bin/bash

# Load environment variables
if [ -f .env ]; then
  export $(cat .env | xargs)
fi

echo "Initializing Evolution Database..."

# Generate Prisma Client
npx prisma generate

# Run Migrations
npx prisma migrate dev --name init

echo "Database Ready. Evolution can proceed."
