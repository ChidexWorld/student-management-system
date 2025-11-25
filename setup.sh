#!/bin/bash

echo "🚀 Setting up Student Management System..."

# Check if .env exists
if [ ! -f .env ]; then
    echo "📄 Creating .env file from .env.example..."
    cp .env.example .env
    echo "✅ .env file created."
    echo "⚠️  IMPORTANT: Please update .env with your MySQL database credentials!"
    echo ""
    echo "Required MySQL settings:"
    echo "  - DB_HOST"
    echo "  - DB_PORT"
    echo "  - DB_NAME"
    echo "  - DB_USER"
    echo "  - DB_PASSWORD"
    echo ""
    read -p "Press Enter after updating .env file to continue..."
else
    echo "⚠️  .env file already exists. Skipping..."
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Initialize database tables
echo "🗄️  Creating database tables..."
npm run db:init

# Ask if user wants to seed sample data
read -p "📊 Do you want to seed the database with sample data? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]
then
    echo "🌱 Seeding database..."
    npm run db:seed
    echo "✅ Database seeded with sample data!"
fi

echo ""
echo "✅ Setup complete!"
echo "🎉 Run 'npm start' or 'npm run dev' to start the server"
echo ""
echo "Available commands:"
echo "  npm start        - Start production server"
echo "  npm run dev      - Start development server with auto-reload"
echo "  npm run db:init  - Create database tables"
echo "  npm run db:seed  - Add sample data"
echo "  npm run db:reset - Reset database (drop & recreate)"