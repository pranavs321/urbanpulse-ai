#!/bin/bash
# UrbanPulse AI — Quick Start Script
echo "🌍 Starting UrbanPulse AI..."

# Start frontend
echo "▶ Starting Next.js frontend on http://localhost:3000"
cd "$(dirname "$0")"
npm run dev &
FRONTEND_PID=$!

# Start backend (if python available)
echo "▶ Starting Python backend on http://localhost:8000"
cd backend
if command -v pip3 &> /dev/null; then
  pip3 install -r requirements.txt -q
  python3 main.py &
  BACKEND_PID=$!
fi

echo ""
echo "✅ UrbanPulse AI is running!"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:8000"
echo "   API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop..."

wait $FRONTEND_PID
