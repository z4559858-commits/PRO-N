Fortnite Mobile Cheat Pack
==========================
Target: com.epicgames.fortnite (UE5)

Features:
  - Fly (gravity = 0)
  - Speed (×2.5)
  - Aimbot (FOV 180)
  - Wallhack (bypass LineOfSight)
  - Shoot through walls (bypass LineTrace)

Setup (Termux + root):
  1. pkg install -y python android-tools
  2. pip install frida-tools pyyaml
  3. wget frida-server arm64 → /data/local/tmp/
  4. su -c "/data/local/tmp/frida-server &"

Run:
  1. Open Fortnite (dummy account)
  2. Enter Creative / Private
  3. cd to pack
  4. bash inject.sh

Warnings:
  - Epic Anti-Cheat = hardest tier
  - Dummy account only
  - Ranked / Battle Royale = permanent ban
