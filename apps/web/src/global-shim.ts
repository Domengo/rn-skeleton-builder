if (typeof (globalThis as any).global === 'undefined') {
  (window as any).global = globalThis;
}
