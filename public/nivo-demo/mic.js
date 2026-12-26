// Passes the microphone's sound to the page. It runs only while Nivo is listening.
registerProcessor('mic', class extends AudioWorkletProcessor {
  constructor() { super(); this.kept = []; this.size = 0; }
  process([input]) {
    if (input[0]) { this.kept.push(input[0].slice()); this.size += input[0].length; }
    if (this.size >= 2048) {
      const all = new Float32Array(this.size);
      let at = 0;
      for (const k of this.kept) { all.set(k, at); at += k.length; }
      this.port.postMessage(all, [all.buffer]);
      this.kept = []; this.size = 0;
    }
    return true;
  }
});
