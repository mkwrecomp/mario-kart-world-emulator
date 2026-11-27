# mario-kart-world-emulator

Game-focused `Eglantine-MKW` compatibility profile built atop Takoroka's `eden-nx2` layer for **Mario Kart World** (`0400C3F00006E000`).

<img width="640" height="480" alt="images1" src="https://github.com/user-attachments/assets/67bfe07c-1a5c-4a67-93b1-374d52e5b0ea" />
<img width="1920" height="1080" alt="images2" src="https://github.com/user-attachments/assets/3b7dfa68-0108-45d2-9dee-bedcc9c5d99f" />

<sub>Knockout Tour and Grand Prix Vulkan render passes</sub>

## Frequently Asked Setup Questions

### How does it fit on 8 GB GPUs?
Automatic `BC3` ASTC texture recompression and driver-budget cache limits hold 8 GB cards around `~6.6 GB` peak VRAM, while 12 GB+ GPUs run native texture formats with `FIFO Relaxed` sync.

<img width="1280" height="720" alt="images3" src="https://github.com/user-attachments/assets/56008b99-5a4c-4432-8444-c68c7f6fcff8" />
<img width="956" height="526" alt="images4" src="https://github.com/user-attachments/assets/d3616ab8-4014-4d0c-af28-326f6a1f884c" />

<sub>BC3 VRAM ceiling and shader pipeline profiles</sub>

### Why were shader caches corrupting on forced exits?
Atomic pipeline cache commits write through temporary files before renaming, paired with shader-build memory-leak fixes and AMD Radeon clean-shutdown patches.

<img width="1920" height="1080" alt="images5" src="https://github.com/user-attachments/assets/e182113c-575c-4ea7-8fa4-72ea2d9dd771" />
<img width="1280" height="720" alt="images6" src="https://github.com/user-attachments/assets/947b7959-7fca-49e0-b383-86524137f67d" />

<sub>Atomic pipeline cache and AMD exit stability</sub>

### How do I load update `917504`?
Place your own legally dumped `prod.keys` in `%APPDATA%\eden\keys\`, select `File > Load File`, and point to `updates\917504\exefs\main` from your personal dump. Use `src/vramPlan.ts` to inspect VRAM allocation targets.

<img width="1080" height="633" alt="images7" src="https://github.com/user-attachments/assets/086b2ce7-cc28-423b-a05e-667947015a8e" />
<img width="640" height="377" alt="images8" src="https://github.com/user-attachments/assets/37e2d73e-db6e-4a91-91f5-59440f9044be" />

<sub>Local update mount verification</sub>
