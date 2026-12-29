const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const pending = [];
const nodes = {};
const node = id => nodes[id] ??= {
  classList: {toggle() {}}, style: {setProperty() {}},
  setAttribute() {}, addEventListener() {}, getBoundingClientRect() {}
};
const ctx = vm.createContext({
  document: {getElementById: node, querySelectorAll: () => [],
    addEventListener(type, handler) { this[type] = handler; }},
  getComputedStyle: () => ({bottom: '0px'}),
  setTimeout: callback => pending.push(callback)
});
vm.runInContext(fs.readFileSync(__dirname + '/script.js', 'utf8'), ctx);

async function test() {
  for (const key of '144') ctx.document.keydown({key});
  assert.equal(node('helpText').textContent.split('4º').length, 2);
  ctx.togglePower();
  ctx.requestFloor(2);
  ctx.togglePower();
  ctx.requestFloor(4);
  while (pending.length) {
    pending.shift()();
    await new Promise(resolve => setImmediate(resolve));
    assert.doesNotMatch(node('helpText').textContent, /null/);
  }
  assert.equal(node('currentFloor').textContent, '4º');
  assert.equal(node('statusText').textContent, 'Parado');
}
test().catch(error => { console.error(error); process.exitCode = 1; });
