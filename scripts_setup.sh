#!/usr/bin/env bash
set -euo pipefail

echo "[1/4] Installing root dependencies..."
npm install

echo "[2/4] Installing backend dependencies..."
npm --prefix backend install

echo "[3/4] Installing frontend dependencies..."
npm --prefix frontend install

echo "[4/4] Done. Next:"
echo "  cp backend/.env.example backend/.env"
echo "  cp frontend/.env.example frontend/.env"
echo "  npm --prefix backend run dev"
echo "  npm --prefix frontend run dev"
