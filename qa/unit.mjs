import assert from 'node:assert/strict'
import {remaining,validReply,party} from '../src/event.ts'
const start=Date.parse(party.start)
assert.deepEqual(remaining(start-90061000),[1,1,1,1])
assert.deepEqual(remaining(start+1000),[0,0,0,0])
assert.equal(validReply('   ','yes'),false)
assert.equal(validReply('Lee',''),false)
assert.equal(validReply('Éva','no'),true)
console.log('Countdown and reply checks passed')
