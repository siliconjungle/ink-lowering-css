# Ink CSS source output

`lower(unit)` emits a captured CSS syntax tree through the pinned css-tree
generator. Component-value captures use a separate immutable lexical format;
their output preserves the original source text exactly, including comments,
escapes and input characters normalized only for token capture.

This package supplies CSS source output. Runtime CSS parsing, serialization of
newly computed token streams, style resolution, layout and painting remain
separate unfinished requirements.

Install this development library from `git+https://github.com/siliconjungle/ink-lowering-css.git`. Internal dependencies use full Git commit pins. An npm registry release and complete web-platform support are not implied.
