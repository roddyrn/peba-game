# Rally World Reborn — assets

CC0 sources: https://tevy.dev/models/rally-car (v1), https://tevy.dev/models/supercar (v2), https://tevy.dev/models/classic-coupe (v1), https://tevy.dev/models/norway-spruce; https://polyhaven.com/a/garage_floor, https://polyhaven.com/a/gravel_road, https://polyhaven.com/a/aerial_grass_rock. Assets are loaded remotely; runtime rendering and URLs have not been device-tested. Workshop architecture is newly constructed with engine primitives; no previous renderer is imported. Babylon.js 7.54.3 and loaders loaded from jsDelivr. Legacy file preserved separately. Prototype only: no multiplayer, career, opponent AI, damage or sensor steering yet.

## 0.2.0
Terrain normals corrected, subdivided terrain, textured shoulders, continuous distant ridges, vegetation exclusion and distance culling, camera and HUD corrections. Existing external vehicle and spruce assets retained. Syntax validated; visual and FPS device testing pending.

## 0.3.0
Independent dynamics module reborn-physics.js: fixed 120 Hz steps, distinct mass/drive/brake/traction profiles, friction-circle approximation, grade, drag, lateral slip, sprung visual body roll/pitch/heave, smooth camera and surface HUD. Isolated numerical test: 10 s Rally acceleration 44.62 m/s; after 2 s braking 25.78 m/s; 5 s gravel 26.91 m/s vs grass 23.12 m/s; finite state. GLB wheel articulation and actual mobile rendering not verified. No opponents or multiplayer yet.

## 0.4.0
Six-driver competition, GLB rivals, countdown, lane selection, contact separation, impulse and sectional damage, finish ranking. Numerical flat-track test reached three finishers; remaining AI drivers lagged significantly and require tuning. Rear impact test separated cars to 4.425 m and registered 30% damage in impacted sections. Syntax validated; visual rendering, AI balance, mobile FPS and GLB deformation remain unverified.

## 0.5.0
Independent reborn-sensors.js: separate permission gestures, gravity-vector roll, orientation fallback, calibration, persisted sensitivity/response/invert, manual override, stale-data fallback, diagnostics and pause settings. Numerical test using earlier iPhone gravity sample and synthetic changed reading passed direction inversion and stale fallback. Syntax checked; physical Android/iOS verification pending.

## 0.6.0
Persistent career module, $500 initial balance, six finishing prizes, sectional repairs, five mechanical upgrades with three levels, physics integration, three unlockable Patagonia layouts and local race history. Isolated economy test verified repair, upgrade, first-place reward, stage unlock and duplicate-payment prevention. Syntax validated. Browser integration, persistence on real devices and visual quality remain unverified. Stages reuse the Patagonia environment; GLB visual deformation remains pending.

## 0.7.0
Weather module: deterministic dry, rain and variable evening presets by stage; fog, sunlight, wet surface roughness/tint, local rain and dust particle systems, 512px dynamic vehicle shadows, HUD and common traction factor. Isolated tests: dry grip 1.0, rainy grip 0.7705; braking from 30 m/s for one second produced 20.5824 m/s dry and 22.7437392 m/s wet. Syntax checked. Babylon scene execution, shadows and particle appearance, mobile FPS and texture availability not device-tested. No actual planar reflections or HDR environment maps yet.

## 0.8.0
Experimental two-player LAN duel via WebRTC data channel without signaling service. Bidirectional QR or copy/paste exchange, readiness, asset-loading barrier, synchronized countdown, position updates at 10 Hz, shared finish ranking, heartbeat and disconnect handling. Individual career isolated; multiplayer uses stock mechanical profiles. No network-authoritative collisions, persistent multiplayer championship or more than two humans yet. JavaScript syntax checked; real peer connection, QR scan, synchronized launch and performance not homologated.

## 0.9.0
Adaptive graphics, scene-local asset cloning, throttled HUD, graphical diagnostics, WebGL context-loss reporting, AI steering/pace tuning and start acknowledgment. Isolated AI test with stationary player: 5/5 bots finished dry stage, 3/5 rainy stage, 5/5 evening stage. Syntax validated. Real browser/mobile performance, WebRTC/QR, rendering and remaining AI issues still require homologation; no claim of final production readiness.

## 1.0.0
Initial feature consolidation: finish banner and checkered flags, 3D podium using existing GLB vehicles, local-career winner-only 6.5-second celebration, firework and champagne spray particle effects, race overview minimap, synthesized engine/slip/impact/countdown audio with mute preference, interface styling. Existing economy retained. Syntax validation only; browser audio, 3D podium, visual effects and mobile multiplayer require real-device testing. Multiplayer results remain a separate ranking screen, not the career podium. Not a production certification.
