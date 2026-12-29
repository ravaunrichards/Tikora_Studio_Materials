# Original 3D studio asset production specification

This document defines the original TIKORA Studio asset work required before the interface can be described as a realistic 3D studio. The current repository has organizational categories, not finished studio equipment models. Do not mark this work complete until the editable sources and validated exports exist.

## Required environment set
- Main recording and control room with acoustic treatment, doors, windows, cable paths, floor and ceiling.
- Vocal booth with microphone stand, pop filter, shock mount, headphones and acoustic panels.
- Mixing room with large console, monitor speakers, subwoofer, desk, racks and control displays.
- Instrument room with keyboard/synth stations, drum kit, guitars, basses and instrument stands.
- Mastering room with calibrated monitors, racks, metering and listening position.

## Interactive equipment
- Console channel strips: gain, pan, mute, solo, EQ, sends, inserts, meter and automation controls.
- Master section: output trim, bus routing, monitor selection, loudness and spectrum displays.
- Microphone: model selector, stand height, polar-pattern and input assignment where supported by the audio engine.
- Keyboard: octave, pitch bend, modulation, sustain and MIDI routing.
- Drum pads: load sample, trigger, choke group, pad gain and MIDI note.
- Rack devices: power state, bypass, preset, parameter controls and signal routing.

All controls must bind to actual Studio engine state and report unsupported operations. Do not render controls that only look interactive.

## Delivery format
For each asset package provide:
- Editable Blender source (.blend).
- Exported glTF 2.0 (.glb) with packed textures.
- 2K/4K PBR texture sets where useful.
- Low/medium/high LODs for mobile and desktop.
- Collision and interaction bounds.
- Origin/pivot documentation.
- Material and texture license declarations.
- JSON manifest, preview renders and SHA-256 checksums.
- Accessibility labels and reduced-motion behavior for the interactive controls.

## Performance budgets
Use instancing for repeated knobs and buttons, texture atlases where appropriate, compressed geometry and GPU-friendly materials. Provide an explicit low-detail fallback for mobile WebViews. Avoid loading all rooms and high-resolution textures simultaneously.

## Visual direction
Original TIKORA industrial design, realistic proportions, physically plausible materials, coherent lighting and readable labels. Reference commercial studio equipment for function and ergonomics only. Do not copy manufacturers' logos, branded product skins or protected artwork.

## Automated source generation
- Original Blender generator: https://github.com/ravaunrichards/Tikora_Original_Assets/blob/main/assets/creator-studio/studio-room/generate_studio_room.py
- Build workflow: https://github.com/ravaunrichards/Tikora_Original_Assets/actions/workflows/build-studio-assets.yml
- The workflow must produce the editable .blend, optimized .glb, rendered PNG preview, manifest and SHA-256 checksums. A successful build alone does not equal visual approval or runtime integration.

## Acceptance checks
1. All models open in Blender without missing dependencies.
2. GLB exports load in the approved runtime.
3. Textures and materials resolve offline.
4. LODs switch correctly on target devices.
5. Interactive hit targets map to named controls.
6. Control events change the real engine state.
7. Keyboard, screen-reader and touch alternatives exist.
8. No licensed asset is included without documented permission.
