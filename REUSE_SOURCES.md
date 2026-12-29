# Existing TIKORA repository reuse register

The following resources were inspected as part of the Studio integration. Reuse only the parts whose purpose and license fit the Studio. Keep each original product boundary intact.

## Main TIKORA application
Repository: https://github.com/ravaunrichards/Tikora
- src/MediaVideoEditor.tsx — existing video editing, camera capture, voiceover, trim, looks, aspect ratios, templates, transitions and browser export. Extended with an optional music soundtrack input and reused in the Music Video workspace.
- src/MediaPhotoEditor.tsx — existing photo crop/aspect and filter editor. Reused in Artwork & Thumbnails.
- src/AudioLibrary.tsx — authenticated verified audio catalogue and preview. Reused in Sound Library.
- src/lib/audio-assets.ts — audio catalogue, signed preview/download URLs, asset metadata, license and attribution contract.
- src/MediaPublishingStudio.tsx — existing media upload and publishing workflows; keep publishing separate from Studio project editing.
- src/MediaPlayer.tsx — playback/library UI reference; do not replace the professional multitrack editor with a consumer media player.
- audio-library/ — approved/original/processed/rejected asset lifecycle, categories, attribution, checksums and metadata.
- supabase/functions/audio-asset-access and audio-catalog-api — existing authenticated audio access and catalogue contracts. Do not duplicate these APIs.

## Current TIKORA Studio source module
Repository: https://github.com/ravaunrichards/Tikora_Studio
- src/TikoraStudioFeature.tsx — multitrack audio, recording, trim/fade/timeline placement, per-track EQ, master bus, WAV export, MIDI editing/import/export, project storage, portable JSON/ZIP archives, lyrics and workspace navigation.
- src/midi-engine.ts — MIDI note scheduling, built-in browser synth/drum voices and Standard MIDI File parsing/export.
- src/project-archive.ts — dependency-free ZIP writer for structured project delivery.
- src/course-catalog.ts — original recording, theory, rhythm, vocal, mixing, mastering, video and release lessons.
- src/StudioRoomViewer.tsx — interactive GLB room viewer with a static preview fallback.
- src/tikora-studio.css — responsive Studio workspace styling.

## MixWave
Repository: https://github.com/ravaunrichards/MixWave
- src/audio/DjEngine.ts — Web Audio engine patterns for deck routing, EQ filters, gain, delay, sampler pads, playback lifecycle and output selection. Use as engineering reference or share safe DSP abstractions; do not embed MixWave as the Studio or rename either product.
- src/audio/dsp.ts — reusable DSP math patterns such as clamping, crossfading and loop position.
- src/library/SamplerPanel.tsx — sampler pad workflow reference.
- src/library/AudioDevicesPanel.tsx — audio device selection and capability-gating reference.
- src/library/SettingsPanel.tsx — audio preferences and control surface patterns.

MixWave remains the separate DJ mixing platform and should retain its own feature identity, library and workflows.

## MixWave_Files
Repository: https://github.com/ravaunrichards/MixWave_Files
- Contains XML controller mappings, skin/layout configurations and language/resource files.
- Treat as compatibility research. Inspect each file's provenance and license before reuse. Do not copy proprietary skins or third-party controller assets without permission.
- Relevant mapping references include generic MIDI, keyboard, Hercules, Denon, Behringer, KORG and other DJ controller configurations.

## TIKORA Studio Materials existing archive
- This repository already contained a large Pro Tools reference archive: keyboard shortcut HTML/CSS, Deck Control help pages, session-template .ptxt files, manuals/PDFs, controller and EUCON/HUI DLLs, IO presets, AVX/PXF plugin binaries, codecs and other vendor runtime files.
- The archive is preserved in place and inventoried in EXISTING_ARCHIVE_INVENTORY.md. The .ptxt files are binary/proprietary and were not decoded, modified or copied. Vendor DLLs, manuals, templates and plug-in binaries are not TIKORA runtime dependencies; verify rights before any use beyond private research.

## TIKORA Media Player
Repository: https://github.com/ravaunrichards/Tikora_Media_Player
- Contains a VLC-derived player/runtime distribution with many codec, audio-filter, audio-output, video-filter and video-output binaries.
- Treat as a format and media-playback reference. Do not copy DLLs or vendor binaries into Studio or claim VLC plugin compatibility without an explicit licensing and technical integration review.

## TIKORA original assets
Repository: https://github.com/ravaunrichards/Tikora_Original_Assets
- assets/creator-studio/README.md defines source/editable export, manifest, licensing, checksums, preview, QA and integration requirements for original creator/editor assets.
- Existing 3D prototypes in unrelated categories (GameWave, MeetWave, Academy, gifts, profile) are not studio equipment and must not be repurposed as microphones, consoles or instruments.
- New studio rooms and equipment require original Blender source, GLB exports, PBR textures, LODs, manifests, preview renders and interaction mapping as specified in 3D_STUDIO_ASSET_SPEC.md.

## Original TIKORA Studio room model
Repository: https://github.com/ravaunrichards/Tikora_Original_Assets
- Generator: assets/creator-studio/studio-room/generate_studio_room.py
- Generated editable Blender source: assets/creator-studio/generated/studio-room/tikora-studio-room.blend
- Generated glTF binary: assets/creator-studio/generated/studio-room/tikora-studio-room.glb
- Rendered preview: assets/creator-studio/generated/studio-room/tikora-studio-room-preview.png
- The model is an original procedural room/equipment visualization. It is loaded in TIKORA Studio through an interactive model viewer with a static preview fallback. The 3D geometry is not a simulation of every physical hardware control.

## TIKORA reference index
Repository: https://github.com/ravaunrichards/Tikora-References
- Use the existing category destination and reference inventory to avoid duplicate references.
- Reference repositories remain maintainer/build inputs, not a public browsing feature.

## Reuse decision
The first Studio integration reuses the existing video editor, photo editor and authenticated sound library. MixWave's audio engine and controller maps are research inputs. No new Render service, worker, database, storage bucket or independent login was added.
