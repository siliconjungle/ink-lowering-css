import * as css from 'css-tree';
import {validateUnit,WebDiagnostic} from '@ink/web-ir';
import {serializeCSSTokens,CSSSyntaxError} from '@ink/web-runtime/css';
import {serializeUnicodeRanges,CSSUnicodeError} from '@ink/web-runtime/css-unicode-range';
export function lower(unit) {
  validateUnit(unit, new Set(['css']));
  // ComponentValues is an immutable lexical capture, rather than a css-tree
  // generation AST. Its source-output path preserves the captured text exactly;
  // serializing newly computed token streams is a separate unfinished stage.
  if(unit.parser.context==='unicodeRange'&&unit.tree.type==='UnicodeRangeList')return unit.source;
  if(unit.parser.context==='componentValues'&&unit.tree.type==='ComponentValues')return unit.source;
  if(unit.parser.context==='valueDefinition'&&unit.tree.type==='ValueGrammar')return unit.source;
  if(unit.parser.context==='math'&&unit.tree.type==='MathCalculation')return unit.source;
  return css.generate(css.fromPlainObject(structuredClone(unit.tree)));
}

export function lowerComponentValues(tokens,options){
  try{return serializeCSSTokens(tokens,options);}catch(error){if(error instanceof CSSSyntaxError)throw new WebDiagnostic(error.code,error.message);throw error;}
}

export function lowerUnicodeRanges(ranges,options){try{return serializeUnicodeRanges(ranges,options);}catch(error){if(error instanceof CSSUnicodeError)throw new WebDiagnostic(error.code,error.message);throw error;}}
