const categories = [
  'acoustic-bass-drum', 'bass-drum-1', 'side-stick', 'acoustic-snare', 'hand-clap',
  'electric-snare', 'low-floor-tom', 'closed-hi-hat', 'high-floor-tom', 'pedal-hi-hat',
  'low-tom', 'open-hi-hat', 'low-mid-tom', 'hi-mid-tom', 'crash-cymbal-1',
  'high-tom', 'ride-cymbal-1', 'chinese-cymbal', 'ride-bell', 'tambourine',
  'splash-cymbal', 'cowbell', 'crash-cymbal-2', 'vibraslap', 'ride-cymbal-2',
  'hi-bongo', 'low-bongo', 'mute-hi-conga', 'open-hi-conga', 'low-conga',
  'high-timbale', 'low-timbale', 'high-agogo', 'low-agogo', 'cabasa',
  'maracas', 'short-whistle', 'long-whistle', 'short-guiro', 'long-guiro',
  'claves', 'hi-wood-block', 'low-wood-block', 'mute-cuica', 'open-cuica',
  'mute-triangle', 'open-triangle'
];

export function getDrumVoiceKind(voice) {
  while (voice && voice.type !== 'Part' && voice.type !== 'Song') {
    if (voice.kind) return ['drum', 'drums', 'single-drum'].includes(voice.kind) ? voice.kind : null;
    voice = voice.parent;
  }
  return null;
}

export function isDrumVoice(voice) {
  return getDrumVoiceKind(voice) !== null;
}

export function getDrumMidiPitch(note) {
  if (note.pitch) return note.pitch.toMIDI();
  const index = categories.indexOf(note.category);
  if (note.sonority !== 'nonPitched' || index < 0) {
    throw new Error(`Unsupported drum note category: ${note.category}`);
  }
  return 35 + index;
}

export function getDrumCategory(midi) {
  return categories[midi - 35] || null;
}
