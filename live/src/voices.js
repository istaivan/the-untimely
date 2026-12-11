// voices.js — every speaker has a wordless synthesised voice (no TTS, no samples): the "mwap mwap"
// of a JRPG dialogue box, built from the house synthesis core first written for The Belated.
// Each cast member's `tone` (story.js) picks an instrument family; the name's hash nudges pitch,
// mouth resonance and syllable length so that no two people sound alike.
import { CAST } from './story.js';
import { EXTRA_CAST } from './levels.js';

// tone -> [instrument, pitch Hz, mouth Hz, syllable s]
const TONES = {
  scroll: ['choir', 118, 900, .22], bright: ['reed', 214, 1420, .115], sage: ['brass', 128, 820, .19],
  gruff: ['throat', 96, 640, .17], nervous: ['nasal', 205, 1560, .095], emperor: ['brass', 104, 700, .2],
  oily: ['doubleReed', 150, 1180, .15], dude: ['breath', 112, 760, .2], well: ['trill', 232, 1500, .11],
  alien: ['chitin', 268, 1880, .12], elder: ['stone', 88, 640, .21], trans: ['reed', 238, 1640, .12],
  priest: ['purr', 168, 960, .16], machine: ['machine', 92, 1060, .17], claudia: ['purr', 294, 1400, .091],
  sara: ['doubleReed', 176, 1180, .145],
};
const palettes = ['brass', 'reed', 'nasal', 'breath', 'radio', 'throat'];
function hash(text) {
  let value = 2166136261;
  for (const c of text) value = Math.imul(value ^ c.codePointAt(0), 16777619);
  return value >>> 0;
}
export function voiceFor(speaker) {
  const name = String(speaker || 'transmission').trim().toUpperCase();
  const who = CAST[name] || EXTRA_CAST[name];
  const h = hash(name);
  if (who && TONES[who.tone]) {
    const [kind, pitch, mouth, beat] = TONES[who.tone];
    return [kind, Math.round(pitch * (0.9 + (h % 21) / 100)), Math.round(mouth * (0.92 + ((h >>> 8) % 17) / 100)), +(beat * (0.94 + ((h >>> 16) % 13) / 100)).toFixed(3)];
  }
  return [palettes[h % palettes.length], 94 + (h >>> 8) % 163, 720 + (h >>> 16) % 950, .105 + (h % 95) / 1000];
}

let active;
export function stopVoice(now) {
  if (!active) return;
  const {bus, nodes, end} = active;
  active = null;
  if (now >= end) return;
  bus.gain.cancelScheduledValues(now);
  bus.gain.setTargetAtTime(.00001, now, .004);
  for (const node of nodes) node.stop(now + .024);
}

export function speak(context, output, speaker, text) {
  if (!context || !output || !String(text || '').trim()) return;
  const now = context.currentTime;
  stopVoice(now);
  const [kind, pitch, mouth, beat] = voiceFor(speaker);
  const line = String(text);
  const seed = hash(line);
  const count = Math.min(6, Math.max(2, Math.ceil(line.trim().split(/\s+/).length / 3)));
  const bus = context.createGain(), nodes = [];
  bus.gain.value = .66;
  bus.connect(output);
  let time = now + .006;
  function band(hz, endHz, q, vol, t, d, shape='bandpass') {
    const filter=context.createBiquadFilter(), envelope=context.createGain();
    filter.type=shape; filter.Q.value=q;
    filter.frequency.setValueAtTime(hz,t);
    filter.frequency.exponentialRampToValueAtTime(endHz,t+d*.8);
    envelope.gain.setValueAtTime(.0001,t);
    envelope.gain.exponentialRampToValueAtTime(vol,t+Math.min(.028,d*.23));
    envelope.gain.exponentialRampToValueAtTime(Math.max(.0002,vol*.62),t+d*.62);
    envelope.gain.exponentialRampToValueAtTime(.0001,t+d);
    filter.connect(envelope); envelope.connect(bus);
    return filter;
  }
  function oscillator(shape, freq, target, t, d, dest) {
    const o=context.createOscillator();
    o.type=shape; o.frequency.setValueAtTime(freq,t);
    o.frequency.exponentialRampToValueAtTime(Math.max(18,target),t+d*.86);
    o.connect(dest); o.start(t); o.stop(t+d+.008); nodes.push(o);
    return o;
  }
  function noise(t, d, dest, salt) {
    const n=Math.max(1,Math.ceil(context.sampleRate*d));
    const b=context.createBuffer(1,n,context.sampleRate), data=b.getChannelData(0);
    let state=(seed ^ salt)>>>0, prev=0;
    for(let i=0;i<n;i++) {state=(Math.imul(state,1664525)+1013904223)>>>0; prev=.38*prev+.62*(state/2147483648-1); data[i]=prev;}
    const src=context.createBufferSource(); src.buffer=b; src.connect(dest); src.start(t); nodes.push(src);
  }
  for(let i=0;i<count;i++) {
    const nibble=(seed >>> (i*4)) & 15;
    const rise=i === count-1 && /\?\s*$/.test(line);
    const hz=pitch*(.9+nibble*.015);
    const d=beat*(.82+((nibble+3)%5)*.055);
    const finish=rise?1.28:(i===count-1?.81:1.03);
    const t=time;
    switch(kind) {
      case 'chitin': {
        for(const off of [0,.036]) {
          const click=band(mouth*1.8,mouth*.82,4,.57,t+off,d*.31);
          noise(t+off,d*.31,click,i*97+Math.round(off*1000));
          oscillator('triangle',hz*2.9,hz*1.6,t+off,d*.40,click);
        }
        oscillator('triangle',hz,hz*.89,t,d,band(hz*1.6,hz*1.2,.8,.15,t,d,'lowpass'));
        break;
      }
      case 'bubble':
      case 'antenna':
      case 'machine': {
        const ratio=kind==='bubble'?1.49:kind==='antenna'?3.13:2.73;
        const carrier=oscillator('sine',hz*1.13,hz*finish,t,d,band(mouth*1.45,mouth*.87,.75,.24,t,d,'lowpass'));
        const depth=context.createGain(); depth.gain.setValueAtTime(hz*(kind==='bubble'?1.7:3.8),t);
        depth.gain.exponentialRampToValueAtTime(hz*.12,t+d); depth.connect(carrier.frequency);
        oscillator('sine',hz*ratio,hz*ratio*(kind==='machine'?1:.79),t,d,depth);
        if(kind==='bubble') noise(t,d,band(1800,920,3,.15,t,d),i+9);
        break;
      }
      case 'choir':
      case 'stone':
      case 'shell': {
        const ratios=kind==='choir'?[1,1.25,1.5]:kind==='stone'?[1,1.41,2.67]:[1,2.33,3.81];
        ratios.forEach((r,j)=>{
          const start=t+j*.012, dur=d*(1-j*.12);
          oscillator(kind==='choir'?'triangle':'sine',hz*r,hz*r*finish,start,dur,
            band(mouth*1.3,mouth*.65,.75,.18/(1+j*.42),start,dur,'lowpass'));
        });
        if(kind==='stone') noise(t,d*.28,band(770,380,2.1,.38,t,d*.28),i+3);
        break;
      }
      case 'doubleReed':
      case 'trill':
      case 'purr': {
        const resonator=band(mouth*.55,mouth*1.14,1.65,.33,t,d);
        const carrier=oscillator(kind==='purr'?'triangle':'sawtooth',hz,hz*finish,t,d,resonator);
        const depth=context.createGain(); depth.gain.value=kind==='purr'?hz*.24:hz*.12; depth.connect(carrier.frequency);
        oscillator('sine',kind==='trill'?31:kind==='purr'?23:13,kind==='trill'?46:18,t,d,depth);
        if(kind==='doubleReed') oscillator('triangle',hz*1.46,hz*1.40*finish,t+.011,d*.86,resonator);
        break;
      }
      default: {
        const open=kind==='nasal'?1.75:kind==='brass'?1.36:1.1;
        const source=oscillator(kind==='reed'?'square':'sawtooth',hz,hz*finish,t,d,
          band(mouth*.49,mouth*open,kind==='radio'?2.8:1.55,.31,t,d));
        source.connect(band(mouth*1.8,mouth*1.42,3.4,.15,t,d));
        if(kind==='breath'||kind==='radio') noise(t,d,band(1960,1200,1.2,.18,t,d),i+13);
        if(kind==='throat') oscillator('triangle',hz*.5,hz*.5*finish,t,d,band(hz*2.3,hz*1.6,1,.16,t,d,'lowpass'));
      }
    }
    time+=d+.028+(nibble%3)*.012;
  }
  active={bus,nodes,end:time+.03};
  // Sources disconnect themselves on completion. The last live source belongs to this bus.
  let remaining=nodes.length;
  for(const n of nodes) n.onended=()=>{n.disconnect(); if(--remaining===0) bus.disconnect();};
}
export function selfCheck() {
  const names = Object.keys(CAST).concat(Object.keys(EXTRA_CAST));
  const voices = names.map((n) => voiceFor(n).join('/'));
  return { speakers: names.length, distinct: new Set(voices).size };
}
