import * as css from 'css-tree';
import {validateUnit} from '@ink/web-ir';
export function lower(unit) {
  validateUnit(unit, new Set(['css']));
  // ComponentValues is an immutable lexical capture, rather than a css-tree
  // generation AST. Its source-output path preserves the captured text exactly;
  // serializing newly computed token streams is a separate unfinished stage.
  if(unit.parser.context==='componentValues'&&unit.tree.type==='ComponentValues')return unit.source;
  return css.generate(css.fromPlainObject(structuredClone(unit.tree)));
}
