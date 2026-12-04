# Ink CSS source output

Math captures produced by `raiseMath` return their exact original source,
including comments and unterminated input accepted at EOF. Computed calculation-tree serialization,
simplification and numeric evaluation remain open.

`lower(unit)` emits a captured CSS syntax tree through the pinned css-tree
generator. Component-value captures use a separate immutable lexical format;
their output preserves the original source text exactly, including comments,
escapes and input characters normalized only for token capture.

`lowerComponentValues(tokens, {profile: 'current', maxOutputLength: 8000000})`
emits a computed semantic token stream through the ordinary Ink CSS serializer,
using its existing generic JavaScript lowering in `@ink/web-runtime/css`.
The optional `legacy-characters` profile selects the earlier identifier set.
Token boundaries, decoded values and hash/numeric flags round-trip; whitespace
may collapse and spellings may change. Invalid/unrepresentable fields fail
explicitly. The serializer checks its result with the ordinary tokenizer.

Complete runtime CSS grammar/recovery, canonical property-specific CSSOM
formatting and preserved comment text, style resolution, layout and painting
remain unfinished requirements.

`lowerUnicodeRanges(ranges)` emits computed Unicode font descriptor intervals
through the same ordinary Ink library used by CSS input. Immutable
`unicodeRange` captures return their original source. Full font/CSSOM/host and
source-equivalence acceptance remain separate.

Install this development library from `git+https://github.com/siliconjungle/ink-lowering-css.git`. Internal dependencies use full Git commit pins. An npm registry release and complete web-platform support are not implied.
