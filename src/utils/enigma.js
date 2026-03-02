import { mod } from './cipherUtils';

// ─── Enigma Machine Constants ──────────────────────────────────────────────────

export const ROTORS = [
  { id: 0, label: 'Rotor I',   wiring: 'EKMFLGDQVZNTOWYHXUSPAIBRCJ', notch: 'Q' },
  { id: 1, label: 'Rotor II',  wiring: 'AJDKSIRUXBLHWTMCQGZNPYFVOE', notch: 'E' },
  { id: 2, label: 'Rotor III', wiring: 'BDFHJLCPRTXVZNYEIWGAKMUSQO', notch: 'V' },
  { id: 3, label: 'Rotor IV',  wiring: 'ESOVPZJAYQUIRHXLNFTGKDCMWB', notch: 'J' },
  { id: 4, label: 'Rotor V',   wiring: 'VZBRGITYUPSDNHLXAWMJQOFECK', notch: 'Z' },
];

export const REFLECTORS = {
  B: 'YRUHQSLDPXNGOKMIEBFZCWVJAT',
  C: 'FVPJIAOYEDRZXWGCTKUQSBNMHL',
};

// ─── Plugboard parser ──────────────────────────────────────────────────────────

export function parsePlugboard(str) {
  const board = {};
  const pairs = str.toUpperCase().replace(/[^A-Z ]/g, '').split(/\s+/);
  for (const pair of pairs) {
    if (pair.length === 2 && pair[0] !== pair[1]) {
      board[pair[0]] = pair[1];
      board[pair[1]] = pair[0];
    }
  }
  return board;
}

// ─── Rotor stepping ───────────────────────────────────────────────────────────

function stepRotors(rotorState) {
  // rotorState: [{rotorId, pos, ringSetting}, ...] — index 0=left, 1=mid, 2=right
  const [r0, r1, r2] = rotorState;
  const notch1 = ROTORS[r1.rotorId].notch.charCodeAt(0) - 65;
  const notch2 = ROTORS[r2.rotorId].notch.charCodeAt(0) - 65;

  let s0 = false, s1 = false, s2 = true;
  if (r2.pos === notch2)       { s1 = true; }
  if (r1.pos === notch1)       { s0 = true; s1 = true; }

  return [
    { ...r0, pos: mod(r0.pos + (s0 ? 1 : 0), 26) },
    { ...r1, pos: mod(r1.pos + (s1 ? 1 : 0), 26) },
    { ...r2, pos: mod(r2.pos + (s2 ? 1 : 0), 26) },
  ];
}

// ─── Single character encryption ──────────────────────────────────────────────

function encryptChar(rotorState, reflectorKey, plugboard, ch) {
  // Plugboard in
  let c = plugboard[ch] || ch;
  let p = c.charCodeAt(0) - 65;

  // Right → Left through rotors
  for (let i = rotorState.length - 1; i >= 0; i--) {
    const { rotorId, pos, ringSetting } = rotorState[i];
    const shift = mod(p + pos - (ringSetting - 1), 26);
    p = mod(ROTORS[rotorId].wiring.charCodeAt(shift) - 65 - pos + (ringSetting - 1), 26);
  }

  // Reflector
  p = REFLECTORS[reflectorKey].charCodeAt(p) - 65;

  // Left → Right through rotors (inverse)
  for (let i = 0; i < rotorState.length; i++) {
    const { rotorId, pos, ringSetting } = rotorState[i];
    const shift = mod(p + pos - (ringSetting - 1), 26);
    const wiring = ROTORS[rotorId].wiring;
    let found = 0;
    for (let j = 0; j < 26; j++) {
      if (mod(wiring.charCodeAt(j) - 65 - pos + (ringSetting - 1), 26) === shift) {
        found = j;
        break;
      }
    }
    p = mod(found - pos + (ringSetting - 1), 26);
  }

  // Plugboard out
  const out = String.fromCharCode(p + 65);
  return plugboard[out] || out;
}

// ─── Main encrypt/decrypt (Enigma is symmetric) ───────────────────────────────

export function enigma(text, rotorConfig, reflectorKey, plugboardStr) {
  const clean     = text.toUpperCase().replace(/[^A-Z]/g, '');
  const plugboard = parsePlugboard(plugboardStr);

  // Build initial rotor state
  let rotorState = rotorConfig.map(r => ({
    rotorId:     r.rotorId,
    pos:         r.pos,
    ringSetting: r.ringSetting,
  }));

  let result = '';
  for (const ch of clean) {
    rotorState = stepRotors(rotorState);
    result    += encryptChar(rotorState, reflectorKey, plugboard, ch);
  }

  const finalPositions = rotorState.map(r => String.fromCharCode(r.pos + 65));
  return { result, finalPositions, error: null };
}
