# Existing archive inventory and reuse boundaries

A full repository tree inspection found a substantial pre-existing Pro Tools reference archive alongside the newly organized Studio material categories. All existing files are preserved.

## Existing reference archive

| Path/category | Contents found | Intended use | Reuse status |
|---|---|---|---|
| Pro Tools Shortcuts | HTML/CSS help pages, including Intro, Globals, Commands/Focus, Edit/Mix, Workspace, Deck Control and RightClick | Understand editing, transport, workspace and controller workflows | Reference only; preserve source attribution and review terms |
| Session Templates | Guitar, Music, Record+Mix, Songwriter, Misc, Post Production and VENUE Live Sound .ptxt files | Study professional session organization and track/bus patterns | Binary/proprietary format; do not parse, convert or redistribute without rights |
| Controllers | D-Command, D-Control, C24, Command8, EUCON, HUI, HWC, MBox3, M-Audio and resource DLLs | Hardware-control reference | Proprietary binaries; do not bundle or load into TIKORA |
| Documentation | Pro Tools installation, reference, plug-in, shortcut and release PDFs | Identify workflow areas and supported control concepts | Copyrighted manuals; no wholesale copying or redistribution |
| IO Settings | Console and interface .pio presets | Understand hardware I/O configuration concepts | Product-specific presets; do not claim compatibility |
| Codecs/MP3 | MP3.dll | Historical codec reference | Binary license/patent status unverified; do not bundle |
| avx2_plug-ins | AVX/PXF plugin binaries and SDK-related files | Legacy plugin architecture research | Proprietary binaries; do not bundle or load |
| bin / plugins / css / scripts | Runtime libraries and support files | Identify legacy application structure | Treat as vendor software; do not copy into TIKORA |
| Fade Presets / Grooves | Preset and groove resources | Study editing/arrangement concepts | Verify provenance and license before any extraction |
| SYNC HD / SYNC IO | Hardware-related reference files | Understand sync and external hardware categories | No compatibility claim |

## Important discovery: binary project templates

The .ptxt session templates are not UTF-8 text files and are treated as proprietary binary references. They were not decoded, modified, copied or integrated. Use their folder names and broad session categories only as research prompts. Create original TIKORA templates from first principles.

## Safe reuse decision

- Existing archive remains untouched.
- No Pro Tools DLL, MP3 DLL, AVX/PXF plugin, proprietary controller binary, session template or vendor manual is added to the TIKORA Studio runtime.
- The TIKORA Studio source module uses original browser-native code and the existing TIKORA MediaVideoEditor, MediaPhotoEditor and AudioLibrary.
- MixWave's source code is a separate TIKORA product and is only an engineering reference unless a specific shared abstraction is reviewed and approved.
- Existing original TIKORA GLB models and procedural sound effects may be reused only in their authorized product role; GameWave/MeetWave/game assets are not studio microphones or consoles.
