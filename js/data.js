/* ==========================================================================
   SKILL TREE — GAME GUIDE DATASET (10 GAMES)
   Easily add new games or edit guide sections right here without touching HTML.
   ========================================================================== */

const GAMES_DATA = [
  {
    id: "tekken8",
    title: "Tekken 8",
    genre: "Fighting",
    difficulty: "Hard",
    platform: "PC / Console",
    developer: "Bandai Namco",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1778820/header.jpg",
    summary: "Master Heat System pressure, frame data, custom button mappings, and aggressive punishers.",
    overview: "Tekken 8 builds on classic 3D limb-based fighting with the Heat System, rewarding calculated aggression and chip damage. Understanding Heat Engagers, recoverable health, and your fastest 10-frame punisher quickly separates beginners from ranked climbers.",
    quickFacts: {
      Genre: "3D Fighting",
      SkillCap: "High",
      Controls: "4-Button Limb System",
      KeyStat: "Heat Timer & Frame Data"
    },
    controls: [
      { action: "Left Punch / Right Punch", input: "1 / 2 (Square / Triangle)" },
      { action: "Left Kick / Right Kick", input: "3 / 4 (Cross / Circle)" },
      { action: "Heat Burst / Heat Smash", input: "2+3 (Bind to R1/RB)" },
      { action: "Rage Art", input: "d/f+1+2 (or R2/RT shortcut)" },
      { action: "Custom Throw Shortcut", input: "Bind 1+3 or 2+4 to L1/LB" }
    ],
    tips: [
      "Save your Heat Burst to extend wall-carry combos or interrupt risky enemy pressure.",
      "Map 2+3 (Heat) and 1+2 / 3+4 shortcuts to shoulder buttons for zero dropped inputs.",
      "Use the My Replay & Tips tool after losses—Tekken 8 automatically flags exact moves you can punish.",
      "Recover white health by landing hits instead of holding back passively during opponent Heat."
    ]
  },
  {
    id: "arena-breakout",
    title: "Arena Breakout",
    genre: "Tactical FPS",
    difficulty: "Hard",
    platform: "Mobile / PC",
    developer: "MoreFun Studios",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/2073620/header.jpg",
    summary: "Extraction shooter survival guide: custom HUD layouts, ammo tiers, budget loadouts, and audio cues.",
    overview: "Arena Breakout rewards patience, sound awareness, and smart risk management. Armor and ammo tier matter far more than the weapon body itself, and extracting alive with modest loot beats losing an expensive kit.",
    quickFacts: {
      Genre: "Extraction FPS",
      SkillCap: "High",
      Controls: "Custom Touch / KB+M",
      KeyStat: "Ammo Penetration Tier"
    },
    controls: [
      { action: "Combined ADS + Fire", input: "Right Thumb Macro / Trigger" },
      { action: "Quick Lean Left / Right", input: "Q / E or Top-Left Claw" },
      { action: "Hold Breath", input: "Auto-trigger on scope ADS" },
      { action: "Reload / Check Mag", input: "R / Alt+T" },
      { action: "Heal Wheel", input: "Quick-slot meds before raids" }
    ],
    tips: [
      "Combine firing with aiming down sights (ADS) in your custom HUD so you react faster in close-quarters hallways.",
      "Invest your budget in Tier 3–4 ammo and headsets before spending on expensive gun attachments.",
      "Always wear a tactical headset to catch footsteps early and hold angles instead of sprinting blindly.",
      "Pack surgical kits, bandages, and painkillers inside your secure case whenever possible."
    ]
  },
  {
    id: "minecraft",
    title: "Minecraft",
    genre: "Sandbox",
    difficulty: "Medium",
    platform: "PC / Cross-Platform",
    developer: "Mojang",
    image: "https://www.minecraft.net/content/dam/minecraftnet/games/minecraft/key-art/Global-Header_Image-Tile_MC-Java-Bedrock_570x321.jpg",
    summary: "Essential survival progression, modded PC load orders, CurseForge dependency tips, and redstone basics.",
    overview: "Whether playing vanilla survival or heavily modded Java packs, clean progression keeps your world fun. When modding on PC, matching your loader version (Forge vs. Fabric) and checking library dependencies prevents crashes before launch.",
    quickFacts: {
      Genre: "Sandbox / Survival",
      SkillCap: "Flexible",
      Controls: "Keyboard + Mouse",
      KeyStat: "Mod Loader Compatibility"
    },
    controls: [
      { action: "Move / Jump / Sprint", input: "WASD / Space / Double-W or Ctrl" },
      { action: "Break / Place Block", input: "Left Click / Right Click" },
      { action: "Inventory / Off-Hand", input: "E / F" },
      { action: "Debug & Coordinates", input: "F3 (Java Edition)" },
      { action: "Mod Config Menu", input: "ESC → Mods (or assigned key)" }
    ],
    tips: [
      "Keep Forge, Fabric, and NeoForge profiles completely separate inside your CurseForge launcher.",
      "Install dependency libraries first (e.g., GeckoLib, Curios, Architectury) matching your exact Minecraft version.",
      "Allocate 6–8 GB of RAM for medium-to-heavy modpacks—too little causes stutters, too much hurts garbage collection.",
      "Back up your world folder before updating core content mods."
    ]
  },
  {
    id: "elden-ring",
    title: "Elden Ring",
    genre: "Action RPG",
    difficulty: "Hard",
    platform: "PC / Console",
    developer: "FromSoftware",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg",
    summary: "Early-game stat priorities, dodge timing fundamentals, weapon upgrade paths, and boss exploration order.",
    overview: "Elden Ring replaces linear walls with open-world exploration. If a boss feels impossible, mark it on your map, upgrade your weapon using Smithing Stones, raise Vigor for survivability, and return stronger.",
    quickFacts: {
      Genre: "Open-World Action RPG",
      SkillCap: "High",
      Controls: "Controller Recommended",
      KeyStat: "Vigor & Weapon Level"
    },
    controls: [
      { action: "Light / Heavy Attack", input: "R1 / R2 (RB / RT)" },
      { action: "Dodge Roll / Sprint", input: "Circle / B (Hold to sprint)" },
      { action: "Ash of War Skill", input: "L2 (LT)" },
      { action: "Two-Hand Weapon", input: "Triangle/Y + R1/RB" },
      { action: "Flask / Quick Items", input: "Square / X" }
    ],
    tips: [
      "Prioritize Vigor early (aim for 30–40 before mid-game) because weapon upgrades boost damage more than raw stats early on.",
      "Dodge into attacks with delayed wind-ups rather than rolling backward away from them.",
      "Keep your Equip Load under 70% to stay in Medium Roll instead of slow Heavy Roll.",
      "Use map markers to track locked doors, tough field bosses, and merchants."
    ]
  },
  {
    id: "cs2",
    title: "Counter-Strike 2",
    genre: "Tactical FPS",
    difficulty: "Hard",
    platform: "PC",
    developer: "Valve",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/730/header.jpg",
    summary: "Spray control patterns, sub-tick counter-strafing, economy management, and essential utility lineups.",
    overview: "Counter-Strike 2 (CS2) builds on classic 5v5 bomb-defusal play with responsive sub-tick movement and dynamic volumetric smokes. Consistent aim starts with disciplined counter-strafing, clean crosshair placement, and coordinated team buys.",
    quickFacts: {
      Genre: "5v5 Tactical Shooter",
      SkillCap: "Very High",
      Controls: "Keyboard + Mouse",
      KeyStat: "Counter-Strafe & Economy"
    },
    controls: [
      { action: "Move / Walk Quietly", input: "WASD / Hold Shift" },
      { action: "Fire / Scope or Burst", input: "Left Click / Right Click" },
      { action: "Drop Weapon / Reload", input: "G / R" },
      { action: "Buy Menu / Scoreboard", input: "B / Tab" },
      { action: "Cycle Grenades", input: "4 (or bind individually)" }
    ],
    tips: [
      "Tap the opposite movement key to stop instantly before shooting—never spray while moving with rifles.",
      "Bind each grenade (smoke, flash, molotov, HE) to its own key so you never fumble during an execute.",
      "Check your team's loss bonus and buy together; avoid single-player force buys on eco rounds.",
      "Learn two reliable smoke lineups per map so you can support any site take immediately."
    ]
  },
  {
    id: "fallout4",
    title: "Fallout 4",
    genre: "Action RPG",
    difficulty: "Medium",
    platform: "PC / Console",
    developer: "Bethesda Game Studios",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/377160/header.jpg",
    summary: "SPECIAL stat builds, settlement supply lines, crafting perks, Power Armor upkeep, and V.A.T.S. basics.",
    overview: "Fallout 4 blends open-world wasteland exploration with weapon modding, faction quests, and settlement building. Planning your early SPECIAL stats around crafting perks like Gun Nut and Armorer unlocks massive power spikes.",
    quickFacts: {
      Genre: "Open-World Action RPG",
      SkillCap: "Medium",
      Controls: "KB+M / Controller",
      KeyStat: "SPECIAL & Perk Builds"
    },
    controls: [
      { action: "Move / Sprint / Jump", input: "WASD / Shift / Space" },
      { action: "Pip-Boy Menu", input: "Tab" },
      { action: "V.A.T.S. Targeting", input: "Q" },
      { action: "Reload / Holster", input: "R (Hold to holster)" },
      { action: "Workshop Build Mode", input: "Hold V (in settlements)" }
    ],
    tips: [
      "Invest in Local Leader (Charisma 6) early to link settlement workshops and share crafting junk automatically.",
      "Pick up desk fans, typewriters, and duct tape—screws and adhesive are constant bottlenecks for weapon upgrades.",
      "Exit Power Armor and remove the Fusion Core when parking in settlements so NPCs don't borrow it during raids.",
      "Use V.A.T.S. to spot distant mines and save critical hits for tough armored enemies."
    ]
  },
  {
    id: "fortnite",
    title: "Fortnite",
    genre: "Battle Royale",
    difficulty: "Medium",
    platform: "PC / Console / Mobile",
    developer: "Epic Games",
    image: "images/Fortnitebanner.jpg",
    summary: "Zero Build positioning, smart rotations, loadout balance, and edit/build fundamentals for late circles.",
    overview: "Whether you play Build Mode or Zero Build, winning in Fortnite comes down to high-ground control, carrying mobility, and picking fights on your terms. Avoid rotating straight through open fields when the storm closes.",
    quickFacts: {
      Genre: "Battle Royale",
      SkillCap: "High",
      Controls: "KB+M / Controller",
      KeyStat: "Mobility & Storm Rotation"
    },
    controls: [
      { action: "Move / Sprint / Mantle", input: "WASD / Shift / Space" },
      { action: "Fire / Aim Down Sights", input: "Left Click / Right Click" },
      { action: "Weapon Slots (1–5)", input: "2–6 or custom mouse keys" },
      { action: "Build Wall / Ramp / Floor", input: "Q / E / C (Custom Binds)" },
      { action: "Quick Edit", input: "F (with Edit on Release)" }
    ],
    tips: [
      "Always dedicate at least one slot to mobility (shockwaves, grappler, or movement items) and one to shields/heals.",
      "Turn on Visualize Sound Effects in Audio Settings to spot footsteps, chests, and nearby gunfights faster.",
      "In Zero Build, carry cover items like Bunkers or stay near natural ridges before taking long-range fights.",
      "Enable Confirm Edit on Release to shave precious milliseconds off Build Mode edits."
    ]
  },
  {
    id: "cod-mobile",
    title: "Call of Duty: Mobile",
    genre: "Tactical FPS",
    difficulty: "Medium",
    platform: "Mobile",
    developer: "TiMi Studio / Activision",
    image: "images/Codmbanner.jpg",
    summary: "3-finger and 4-finger claw HUD setups, Gunsmith balancing, Ranked modes, and BR positioning tips.",
    overview: "Call of Duty: Mobile packs fast 5v5 Multiplayer, Ranked modes, and 100-player Battle Royale into mobile. Customizing your touch layout and pairing low-recoil Gunsmith builds with strong perk synergy dramatically boosts consistency.",
    quickFacts: {
      Genre: "Mobile FPS / BR",
      SkillCap: "Medium-High",
      Controls: "Touch Claw / Controller",
      KeyStat: "ADS Speed & Recoil"
    },
    controls: [
      { action: "Fire / ADS Button", input: "Top-Left / Right Claw Triggers" },
      { action: "Slide / Jump / Prone", input: "Right Thumb Cluster" },
      { action: "Scorestreaks / Operator", input: "Bottom-Center Quick Bar" },
      { action: "Reload / Swap Weapon", input: "Upper-Right Zone" },
      { action: "Gyroscope Aim Assist", input: "ADS-Only Gyro (Optional)" }
    ],
    tips: [
      "Moving from 2 thumbs to a 3- or 4-finger claw layout lets you jump-shot, slide-cancel, and aim simultaneously.",
      "Balance Gunsmith attachments for your mode: prioritize ADS time in MP and bullet spread/range in BR.",
      "Use Dead Silence or Alert perks depending on whether you play Search & Destroy or aggressive Domination.",
      "Pre-aim common head-glitches around corners instead of sprinting through doorways."
    ]
  },
  {
    id: "cod-mw4-warzone",
    title: "Call of Duty: MW4 / Warzone",
    genre: "Battle Royale",
    difficulty: "Hard",
    platform: "PC / Console",
    developer: "Infinity Ward / Activision",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1938090/header.jpg",
    summary: "Master MW4's Ballistic Authority gunplay, zero-bloom hipfire, DMZ extractions, and Warzone rotations.",
    overview: "Call of Duty: Modern Warfare 4 launched in October 2026 alongside Warzone integration, introducing Ballistic Authority—a unified weapon handling and zero-bloom hipfire system—plus 12 launch 6v6 maps and a revamped DMZ extraction sandbox.",
    quickFacts: {
      Genre: "FPS / Battle Royale / DMZ",
      SkillCap: "High",
      Controls: "KB+M / Controller",
      KeyStat: "Ballistic Authority Gunplay"
    },
    controls: [
      { action: "Move / Tactical Sprint", input: "WASD / Double-Shift" },
      { action: "Fire / ADS", input: "Left Click / Right Click" },
      { action: "Armor Plate / Interact", input: "4 (Hold to plate) / E" },
      { action: "Ping Enemy / Location", input: "Middle Click / Alt" },
      { action: "Killstreak / Field Upgrade", input: "3 / X" }
    ],
    tips: [
      "Because MW4 removed hipfire bloom, close-range weapons now reward disciplined crosshair centering before ADS.",
      "In Warzone, prioritize early recon contracts and power positions instead of chasing isolated gunfights mid-circle.",
      "In DMZ, plan your extraction route before looting high-value tech—leaving alive preserves your gear and streak.",
      "Adjust audio presets for clearer footstep propagation and tune FOV to keep peripheral targets visible."
    ]
  },
  {
    id: "gta6",
    title: "Grand Theft Auto VI",
    genre: "Action-Adventure",
    difficulty: "Medium",
    platform: "PS5 / Xbox Series X|S",
    developer: "Rockstar Games",
    image: "https://www.rockstargames.com/VI/_next/static/media/heroKeyArt.0338a8a4.png",
    summary: "Navigate Leonida & modern Vice City: early cash tips, heat management, vehicle handling, and exploration.",
    overview: "Released in November 2026 on PlayStation 5 and Xbox Series X|S, Grand Theft Auto VI returns players to a sprawling modern Vice City across the state of Leonida. Mastering wanted-level escapes, side-hustle cash routes, and dual-protagonist switching keeps progression smooth.",
    quickFacts: {
      Genre: "Open-World Action-Adventure",
      SkillCap: "Medium",
      Controls: "Controller (PS5 / Xbox)",
      KeyStat: "Wanted Level & Cash Flow"
    },
    controls: [
      { action: "Move / Sprint", input: "Left Stick / Tap or Hold Cross/A" },
      { action: "Aim / Fire", input: "L2 / R2 (LT / RT)" },
      { action: "Take Cover", input: "R1 / RB" },
      { action: "Weapon / Radio Wheel", input: "Hold L1 (LB) / D-Pad Left" },
      { action: "Enter / Exit Vehicle", input: "Triangle / Y" }
    ],
    tips: [
      "Switch vehicles and break line of sight in alleys or coastal side streets to lose high wanted levels faster.",
      "Invest early mission payouts into reliable getaway cars and essential weapon upgrades before cosmetic mods.",
      "Explore Leonida's side activities early—they unlock gear, contacts, and fast cash without rushing the main story.",
      "Use cover consistently in shootouts rather than running straight across open streets."
    ]
  }
];
