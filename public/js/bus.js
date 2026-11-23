// Acknowledgement: parts of this file were designed and written with help from Claude (Anthropic's AI assistant). The author tested the code and can explain it. Puzzles come from Marc Conrad's Banana API (https://marcconrad.com/uob/banana/doc.php).
// Event-driven client: a tiny publish/subscribe bus. UI code emits events, other code reacts.
const bus = {
  handlers: {},
  on(name, fn) { (this.handlers[name] = this.handlers[name] || []).push(fn); },
  emit(name, data) { (this.handlers[name] || []).forEach(fn => fn(data)); },
};
