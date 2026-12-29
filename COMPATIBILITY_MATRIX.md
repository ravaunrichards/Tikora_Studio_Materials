# Compatibility and standards register

| Area | Standards / formats to investigate | Current browser-module status |
|---|---|---|
| Audio import | WAV, AIFF, FLAC, MP3, AAC/M4A, OGG, Opus | Browser-decoder dependent |
| Audio export | PCM WAV, Broadcast WAV | Stereo 16-bit PCM WAV mixdown implemented |
| Video containers | MP4, MOV, WebM, MKV | WebM render only where MediaRecorder codec is supported |
| Video codecs | H.264, H.265/HEVC, AV1, ProRes | Not guaranteed; browser/encoder/license dependent |
| MIDI | MIDI 1.0, MIDI 2.0, Web MIDI | Not yet implemented |
| Project interchange | AAF, OMF, MusicXML, XML timelines | Not yet implemented |
| Plugin formats | VST3, AU, AAX, CLAP, LV2; legacy VST2 only if permitted | Not supported in browser-only module |
| Device routing | Web Audio, AudioWorklet, Web MIDI, ASIO, Core Audio, WASAPI, JACK | Web Audio browser output only |
| Control | OSC, MIDI CC | Not yet implemented |

Never list a format as supported until import/export or host integration is implemented and tested. Plugin standards are not interchangeable; each has host, platform, SDK, licensing and binary compatibility requirements. AAX, AU, VST and native driver support require a suitable native host.

## Reusable TIKORA sources to inspect
- Tikora main repository: existing media editor, audio library, creator media and storage conventions.
- MixWave: DJ mixing UI and workflow components only where relevant; keep MixWave a separate product.
- MixWave_Files: controller mappings and configuration examples; inspect licenses and formats before reuse.
- Tikora_Original_Assets: original platform assets and asset catalog.
- Tikora-References: existing platform references.
- Tikora-Academy: course organization and identity integration patterns.
