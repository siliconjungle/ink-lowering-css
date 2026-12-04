import * as css from 'css-tree';
import {validateUnit} from '@ink/web-ir';
export function lower(unit) {
  validateUnit(unit, new Set(['css']));
  return css.generate(css.fromPlainObject(structuredClone(unit.tree)));
}
