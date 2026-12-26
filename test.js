const assert = require('node:assert/strict')
const steps = require('./case')
const seen = new Set()
function walk(id, path = []) {
  if(id === 'end') {
    assert.equal(path.length,3)
    return 1
  }
  assert(!path.includes(id), 'Loop at '+id)
  seen.add(id)
  const step=steps[id]
  assert(step && step.source && step.event && step.prompt, id)
  assert(step.options.length>=2)
  return step.options.reduce((sum,[label,next,note])=>{
    assert(label && note)
    return sum+walk(next,[...path,id])
  },0)
}
console.log(walk('alert'),'routes completed')
assert.equal(seen.size,Object.keys(steps).length)
