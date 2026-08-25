/**
 * grammar.js — Tree-sitter grammar for Nix.js html`` tagged templates.
 *
 * Recognizes `html\`...\`` tagged template literals and `raw(\`...\`)` function
 * calls wrapping template literals, and parses the inner HTML content: elements,
 * attributes (including @event.modifier bindings and ref/show/hide directives),
 * text, comments, and ${...} substitutions.
 *
 * `html` is a tagged template (html\`...\`); `raw` is a function that takes a
 * template literal argument (raw(\`...\`)). Both are treated identically — the
 * inner HTML content gets the same parsing and highlighting.
 */
module.exports = grammar({
  name: "nix_js_template",

  word: $ => $.identifier,

  rules: {
    source_file: $ => repeat($._template),

    // ── Tagged template ────────────────────────────────────────────────
    // html`...` is a tagged template; raw(`...`) is a function call wrapping
    // a template literal. Both share the same template_string rule so the
    // inner HTML content is parsed identically.
    _template: $ => choice(
      seq(
        field("tag", $.template_tag),
        field("content", $.template_string),
      ),
      seq(
        field("tag", $.raw_function_tag),
        "(",
        field("content", $.template_string),
        ")",
      ),
    ),

    template_tag: $ => "html",
    raw_function_tag: $ => "raw",

    template_string: $ => seq(
      "`",
      repeat(choice(
        $.template_content,
        $.template_substitution,
      )),
      "`",
    ),

    template_content: $ => choice(
      $.html_element,
      $.text,
      $.comment,
      $.doctype,
    ),

    template_substitution: $ => seq(
      "${",
      optional($.expression),
      "}",
    ),

    // ── HTML elements ──────────────────────────────────────────────────
    // Void elements are a dedicated rule so that an open tag followed by
    // `${...}` is unambiguous: `<div>${x}</div>` parses the substitution as
    // element content, `<br/>${x}` as a sibling.
    html_element: $ => choice(
      seq(
        $.open_tag,
        repeat(choice($.html_element, $.text, $.template_substitution, $.comment)),
        $.close_tag,
      ),
      $.void_element,
    ),

    void_element: $ => seq(
      "<",
      field("name", $.void_tag_name),
      repeat($.attribute),
      choice(">", "/>"),
    ),

    open_tag: $ => seq(
      "<",
      field("name", $.tag_name),
      repeat($.attribute),
      choice(">", "/>"),
    ),

    close_tag: $ => seq("</", $.tag_name, ">"),

    // ── Attributes ─────────────────────────────────────────────────────
    attribute: $ => choice(
      seq($.event_binding, optional($.attr_space)),
      seq($.directive_attribute, optional($.attr_space)),
      seq($.regular_attribute, optional($.attr_space)),
    ),

    event_binding: $ => seq(
      "@",
      field("event", $.event_name),
      repeat($.modifier),
      "=",
      field("value", $.attribute_value),
    ),

    modifier: $ => seq(
      ".",
      field("name", $.modifier_name),
    ),

    event_name: $ => /[a-zA-Z][a-zA-Z0-9:-]*/,

    modifier_name: $ => choice(
      "prevent", "stop", "self", "once",
      "capture", "passive",
      "enter", "escape", "space", "tab",
      "delete", "backspace",
      "up", "down", "left", "right",
      /[a-z]/,
    ),

    directive_attribute: $ => seq(
      field("name", choice("ref", "show", "hide")),
      optional(seq("=", field("value", $.attribute_value))),
    ),

    regular_attribute: $ => seq(
      field("name", $.attribute_name),
      optional(seq("=", field("value", $.attribute_value))),
    ),

    // ── Tokens ─────────────────────────────────────────────────────────
    tag_name: $ => /[a-zA-Z][a-zA-Z0-9-]*/,
    void_tag_name: $ => choice(
      "area", "base", "br", "col", "embed", "hr", "img", "input",
      "link", "meta", "param", "source", "track", "wbr",
    ),
    attribute_name: $ => /[a-zA-Z_][a-zA-Z0-9-:]*/,
    attribute_value: $ => choice(
      $.quoted_string,
      $.bare_string,
    ),
    // Quoted value that may contain ${...} substitutions (partial attribute
    // interpolation), e.g. `class="btn ${size}"`.
    quoted_string: $ => choice(
      seq('"', repeat(choice($.string_chunk, $.template_substitution)), '"'),
      seq("'", repeat(choice($.string_chunk, $.template_substitution)), "'"),
    ),
    // Unquoted value that may contain ${...} substitutions, e.g. `id=pre-${slug}`
    // or a full binding `id=${slug}`.
    bare_string: $ => repeat1(choice($.bare_chunk, $.template_substitution)),
    string_chunk: $ => /[^"$\\]+/,
    bare_chunk: $ => /[^\s"'$<>\\]+/,
    attr_space: $ => /[ \t\n\r\f]+/,
    text: $ => /[^<${`]+/,
    comment: $ => seq("<!--", /[^>]*/, "-->"),
    doctype: $ => seq(/<!doctype/i, /[^>]*/, ">"),
    expression: $ => /[^}]+/,
    identifier: $ => /[a-zA-Z_$][a-zA-Z0-9_$]*/,
  },
});
