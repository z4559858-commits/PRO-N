#!/data/data/com.termux/files/usr/bin/bash
set -e

PKG="com.epicgames.fortnite"
SCRIPT="$(dirname "$0")/fn_cheat.js"
FRIDA_SERVER="/data/local/tmp/frida-server"

echo "=== Fortnite Injector ==="

if ! su -c "id" 2>/dev/null | grep -q "uid=0"; then
    echo "[!] root required"
    exit 1
fi

if [ ! -f "$FRIDA_SERVER" ]; then
    echo "[!] frida-server missing"
    exit 1
fi

if ! su -c "pidof frida-server" >/dev/null 2>&1; then
    echo "[*] starting frida-server..."
    su -c "$FRIDA_SERVER &" &
    sleep 2
fi

if ! su -c "pidof $PKG" >/dev/null 2>&1; then
    echo "[*] launching $PKG..."
    su -c "monkey -p $PKG 1" &
    sleep 15
fi

echo "[*] injecting fn_cheat.js..."
frida -U -n "$PKG" -l "$SCRIPT" --no-pause

echo "[+] done"
