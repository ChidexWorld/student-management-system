#!/bin/bash

echo "🚀 Setting up Student Management System..."

# Check if .env exists
if [ ! -f .env ]; then
    echo "📄 Creating .env file from .env.example..."
    cp .env.example .env
    echo "✅ .env file created. Please update it with your configuration."
else
    echo "⚠️  .env file already exists. Skipping..."
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Run database migrations
echo "🗄️  Running database migrations..."
npm run db:migrate

echo "✅ Setup complete!"
echo "🎉 Run 'npm start' or 'npm run dev' to start the server"
