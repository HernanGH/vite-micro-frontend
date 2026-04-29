#!/bin/bash

echo "🚀 Starting Microfrontend Platform..."

echo "📦 Building and starting Home remote (Port 5001)..."
cd home
npm run build
npm run preview &
HOME_PID=$!
cd ..

echo "⚙️ Building and starting Settings remote (Port 5002)..."
cd settings
npm run build
npm run preview &
SETTINGS_PID=$!
cd ..

echo "🖥️ Starting Shell host (Port 4000)..."
cd shell
npm run dev -- --port 4000 &
SHELL_PID=$!
cd ..

echo ""
echo "✅ All services started!"
echo "👉 Shell is running at: http://localhost:4000"
echo "Press Ctrl+C to stop all services."

# Trap SIGINT and SIGTERM to clean up background processes
cleanup() {
    echo ""
    echo "🛑 Stopping services..."
    kill $HOME_PID
    kill $SETTINGS_PID
    kill $SHELL_PID
    exit 0
}

trap cleanup SIGINT SIGTERM

# Wait indefinitely until interrupted
wait
