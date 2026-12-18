#!/usr/bin/env bash
set -e

IMAGE="build/main_floppy.img"
VNC_DISPLAY=":1"
VNC_PORT=5901
WEB_PORT=6080

if [ ! -f "$IMAGE" ]; then
    echo "Error: $IMAGE not found. Did you build your project first?"
    exit 1
fi

# Start websockify in the background
websockify --web=/usr/share/novnc/ "$WEB_PORT" "localhost:$VNC_PORT" > /dev/null 2>&1 &
WEBSOCKIFY_PID=$!

# Ensure websockify is killed when the script exits (normal exit, Ctrl+C, or error)
cleanup() {
    echo ""
    echo "Shutting down noVNC bridge (PID $WEBSOCKIFY_PID)..."
    kill "$WEBSOCKIFY_PID" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

echo "noVNC running on port $WEB_PORT (open /vnc.html in your browser)."
echo "Starting QEMU... Press Ctrl+C to stop both QEMU and noVNC."

# Run QEMU in the foreground
qemu-system-i386 \
    -drive file="$IMAGE",format=raw,if=floppy \
    -audiodev none,id=noaudio \
    -vnc "$VNC_DISPLAY"
