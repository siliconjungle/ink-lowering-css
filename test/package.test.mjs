import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as api from '../index.mjs';
test('public package source and dependency boundary',()=>{const unit=JSON.parse(readFileSync(new URL('./source-unit.json',import.meta.url)));const text=api.lower(unit);assert.equal(typeof text,'string');assert.ok(text.includes("color:red"));});
