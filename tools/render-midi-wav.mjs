import { readFileSync, writeFileSync } from "node:fs";

const inputPath = process.argv[2];
const outputPath = process.argv[3];
const sampleRate = 44100;
const masterGain = 0.13;

if (!inputPath || !outputPath) {
  throw new Error("Usage: node tools/render-midi-wav.mjs input.mid output.wav");
}

const bytes = readFileSync(inputPath);

function readVarLen(cursor) {
  let value = 0;
  let byte = 0;
  do {
    byte = bytes[cursor.offset++];
    value = (value << 7) | (byte & 0x7f);
  } while (byte & 0x80);
  return value;
}

function parseMidi() {
  if (bytes.toString("ascii", 0, 4) !== "MThd") throw new Error("Invalid MIDI header");
  const division = bytes.readUInt16BE(12);
  let offset = 14;
  const notes = [];
  let tempo = 500000;
  let tick = 0;
  let seconds = 0;
  const active = new Map();

  if (bytes.toString("ascii", offset, offset + 4) !== "MTrk") throw new Error("Missing MIDI track");
  const trackLength = bytes.readUInt32BE(offset + 4);
  offset += 8;
  const end = offset + trackLength;
  let runningStatus = 0;

  while (offset < end) {
    const cursor = { offset };
    const delta = readVarLen(cursor);
    offset = cursor.offset;
    tick += delta;
    seconds += (delta * tempo) / division / 1000000;

    let status = bytes[offset++];
    if (status < 0x80) {
      offset -= 1;
      status = runningStatus;
    } else {
      runningStatus = status;
    }

    if (status === 0xff) {
      const type = bytes[offset++];
      const metaCursor = { offset };
      const length = readVarLen(metaCursor);
      offset = metaCursor.offset;
      if (type === 0x51 && length === 3) {
        tempo = (bytes[offset] << 16) | (bytes[offset + 1] << 8) | bytes[offset + 2];
      }
      offset += length;
      continue;
    }

    if (status === 0xf0 || status === 0xf7) {
      const sysexCursor = { offset };
      const length = readVarLen(sysexCursor);
      offset = sysexCursor.offset + length;
      continue;
    }

    const command = status & 0xf0;
    const channel = status & 0x0f;

    if (command === 0x80 || command === 0x90) {
      const note = bytes[offset++];
      const velocity = bytes[offset++];
      const key = `${channel}:${note}`;
      if (command === 0x90 && velocity > 0) {
        active.set(key, { note, velocity, start: seconds });
      } else if (active.has(key)) {
        const started = active.get(key);
        notes.push({ ...started, end: seconds });
        active.delete(key);
      }
    } else if (command === 0xc0 || command === 0xd0) {
      offset += 1;
    } else {
      offset += 2;
    }
  }

  for (const started of active.values()) {
    notes.push({ ...started, end: seconds });
  }

  return { notes, duration: seconds };
}

function noteFrequency(note) {
  return 440 * 2 ** ((note - 69) / 12);
}

function synthesize({ notes, duration }) {
  const totalSamples = Math.ceil((duration + 0.25) * sampleRate);
  const pcm = new Float32Array(totalSamples);

  for (const note of notes) {
    if (note.note < 24) continue;
    const frequency = noteFrequency(note.note);
    const start = Math.max(0, Math.floor(note.start * sampleRate));
    const isBass = note.note < 60;
    const tail = isBass ? 0.06 : 0.16;
    const end = Math.min(totalSamples, Math.ceil((note.end + tail) * sampleRate));
    const noteLength = Math.max(0.001, note.end - note.start);
    const velocity = note.velocity / 127;

    for (let index = start; index < end; index += 1) {
      const time = (index - start) / sampleRate;
      const releaseTime = Math.max(0, time - noteLength);
      const attack = Math.min(1, time / (isBass ? 0.006 : 0.004));
      const pluckDecay = Math.exp(-time * (isBass ? 3.2 : 7.6));
      const sustain = isBass ? 0.34 : 0.08;
      const release = releaseTime > 0 ? Math.max(0, 1 - releaseTime / tail) : 1;
      const envelope = attack * Math.max(sustain, pluckDecay) * release;
      const phase = 2 * Math.PI * frequency * time;
      const vibrato = Math.sin(2 * Math.PI * 5.5 * time) * (isBass ? 0.001 : 0.0025);
      const modPhase = 2 * Math.PI * frequency * (time + vibrato);
      const fundamental = Math.sin(modPhase);
      const octave = Math.sin(modPhase * 2) * (isBass ? 0.16 : 0.28);
      const sparkle = Math.sin(modPhase * 3) * (isBass ? 0.05 : 0.18) * Math.exp(-time * 9);
      const triangle = (2 / Math.PI) * Math.asin(Math.sin(phase));
      const tone = isBass
        ? triangle * 0.82 + Math.sin(phase * 0.5) * 0.16
        : fundamental * 0.68 + octave + sparkle;
      pcm[index] += tone * envelope * velocity * masterGain;
    }
  }

  const delaySamples = Math.round(sampleRate * 0.18);
  for (let index = delaySamples; index < pcm.length; index += 1) {
    pcm[index] += pcm[index - delaySamples] * 0.16;
  }

  let peak = 0;
  for (const sample of pcm) peak = Math.max(peak, Math.abs(sample));
  const normalize = peak > 0.92 ? 0.92 / peak : 1;
  return { pcm, normalize };
}

function writeWav({ pcm, normalize }) {
  const dataSize = pcm.length * 2;
  const buffer = Buffer.alloc(44 + dataSize);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);

  for (let index = 0; index < pcm.length; index += 1) {
    const sample = Math.max(-1, Math.min(1, pcm[index] * normalize));
    buffer.writeInt16LE(Math.round(sample * 32767), 44 + index * 2);
  }

  writeFileSync(outputPath, buffer);
}

writeWav(synthesize(parseMidi()));
