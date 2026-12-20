import assert from 'node:assert/strict';
import * as api from './src/index.mjs';
const f=api.filters('tag=a%26b&tag=c&tag=c&page=-1');
assert.deepEqual(f,{page:1,tags:['a&b','c']});
assert.deepEqual(api.filters(api.query(f)),f);
