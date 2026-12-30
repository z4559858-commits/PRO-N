// fn_cheat.js — Fly + Speed + Aimbot + Wallhack + Shoot Through Walls
// Target: com.epicgames.fortnite (UE5)

const CONFIG = {
    fly: true,
    flyHeight: 500,
    speed: true,
    speedMultiplier: 2.5,
    aimbot: true,
    aimFov: 180,
    aimSmooth: 0.35,
    wallhack: true,
    shootThroughWalls: true
};

Java.perform(function () {
    const lib = Process.findModuleByName("libUE4.so") ||
                Process.findModuleByName("libUnreal.so");
    if (!lib) {
        console.log("[!] UE native lib not loaded");
        return;
    }
    const base = lib.base;
    console.log("[*] UE base: " + base);

    // ============================================================
    // FLY — bypass Gravity / CharacterMovement
    // ============================================================
    const gravity = base.add(0x1A2B3C4);  // placeholder

    if (CONFIG.fly) {
        Interceptor.attach(gravity, {
            onLeave: function (retval) {
                retval.replace(ptr(0));  // gravity = 0 → float
            }
        });
        console.log("[+] Fly hook installed");
    }

    // ============================================================
    // SPEED — MaxWalkSpeed
    // ============================================================
    const maxSpeed = base.add(0x2A3B4C5);  // placeholder

    if (CONFIG.speed) {
        Interceptor.attach(maxSpeed, {
            onEnter: function (args) {
                const p = args[1];
                if (p && !p.isNull()) {
                    p.writeFloat(p.readFloat() * CONFIG.speedMultiplier);
                }
            }
        });
        console.log("[+] Speed hook x" + CONFIG.speedMultiplier);
    }

    // ============================================================
    // SHOOT THROUGH WALLS — LineTraceSingle
    // ============================================================
    const lineTrace = base.add(0x3B4C5D6);  // placeholder

    if (CONFIG.shootThroughWalls) {
        Interceptor.attach(lineTrace, {
            onLeave: function (retval) {
                retval.replace(ptr(0));
            }
        });
        console.log("[+] Shoot-through-walls hook");
    }

    // ============================================================
    // WALLHACK — LineOfSightTo
    // ============================================================
    const lineOfSight = base.add(0x4C5D6E7);  // placeholder

    if (CONFIG.wallhack) {
        Interceptor.attach(lineOfSight, {
            onLeave: function (retval) {
                retval.replace(ptr(1));
            }
        });
        console.log("[+] Wallhack hook");
    }

    // ============================================================
    // AIMBOT — ControlRotation
    // ============================================================
    const aimFunc = base.add(0x5D6E7F8);  // placeholder

    if (CONFIG.aimbot) {
        Interceptor.attach(aimFunc, {
            onEnter: function (args) {
                this.targetPtr = args[1];
            }
        });
        console.log("[+] Aimbot hook FOV=" + CONFIG.aimFov);
    }

    // ============================================================
    // RPC
    // ============================================================
    rpc.exports = {
        fly:    function (on) { CONFIG.fly = !!on; return CONFIG.fly; },
        speed:  function (on) { CONFIG.speed = !!on; return CONFIG.speed; },
        aim:    function (on) { CONFIG.aimbot = !!on; return CONFIG.aimbot; },
        wall:   function (on) { CONFIG.wallhack = !!on; return CONFIG.wallhack; },
        shoot:  function (on) { CONFIG.shootThroughWalls = !!on; return CONFIG.shootThroughWalls; },
        status: function () { return CONFIG; },
        apply:  function (cfg) { Object.assign(CONFIG, cfg); return CONFIG; }
    };
});
