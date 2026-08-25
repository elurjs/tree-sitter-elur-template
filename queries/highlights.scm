; queries/highlights.scm — Coloreado para Nix.js html`` y raw(``) templates
;
; Convención de capturas: https://tree-sitter.github.io/tree-sitter/highlighting

; ── Tags ──────────────────────────────────────────────────────────────
(template_tag) @keyword.function
(raw_function_tag) @keyword.function

(tag_name) @tag
(close_tag (tag_name) @tag)

; ── Event bindings (@click.prevent.stop) ─────────────────────────────
(event_binding
  "@" @punctuation.special
  (event_name) @function)

; ── Modifiers (.prevent .stop .enter) ────────────────────────────────
(modifier
  "." @punctuation.delimiter
  (modifier_name) @attribute)

; ── Directives (ref, show, hide) ─────────────────────────────────────
(directive_attribute
  (name) @keyword.directive)

; ── Regular attributes ───────────────────────────────────────────────
(attribute_name) @attribute
(attribute_value) @string

; ── Template substitutions (${...}) ──────────────────────────────────
(template_substitution
  "${" @punctuation.special
  "}" @punctuation.special)

; ── Strings ──────────────────────────────────────────────────────────
(string) @string

; ── Text & comments ──────────────────────────────────────────────────
(text) @text
(comment) @comment
(doctype) @keyword.directive

; ── Punctuation ──────────────────────────────────────────────────────
(open_tag "<" @punctuation.bracket)
(open_tag ">" @punctuation.bracket)
(open_tag "/>" @punctuation.bracket)
(close_tag "</" @punctuation.bracket)
(close_tag ">" @punctuation.bracket)
