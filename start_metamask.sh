#!/bin/bash

# Kill all Node processes
pkill -f node
echo "[+] All Node processes killed."

# Pick a high port
PORT=65000

# Update bin/www to use this port
sed -i "s/process.env.PORT || '.*'/process.env.PORT || '$PORT'/" ./bin/www
echo "[+] Set app port to $PORT"

# Start MetaMask app in background
npm start &
APP_PID=$!
echo "[+] MetaMask app started with PID $APP_PID"

# Wait 3 seconds for app to start
sleep 3

# Check if app is running
curl -s http://localhost:$PORT > /dev/null
if [ $? -eq 0 ]; then
    echo "[+] App is running on port $PORT"
else
    echo "[-] Failed to start app. Check logs."
fi

# Start Cloudflare tunnel
cloudflared tunnel --url http://localhost:$PORT
