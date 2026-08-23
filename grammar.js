/**
 * grammar.js — Tree-sitter grammar for Nix.js html`` tagged templates.
 *
 * Recognizes `html\`...\`` tagged template literals and parses the inner HTML
 * content: elements, attributes (including @event.modifier bindings and
 * ref/show/hide directives), text, comments, and ${...} substitutions.
 *
 * Only the `html` tag is supported (the sole tagged template in the Nix.js
 * runtime). `raw` is a function, not a tagged template, and `ui`/`svg` do not
 * exist in the runtime.
 */
module.exports = grammar({
  name: "nix_js_template",

  word: $ => $.identifier,

  rules: {
    source_file: $ => repeat($._template),

    // ── Tagged template ────────────────────────────────────────────────
    _template: $ => seq(
      field("tag", $.template_tag),
      field("content", $.template_string),
    ),

    template_tag: $ => "html",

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
    html_element: $ => choice(
      seq(
        $.open_tag,
        repeat(choice($.html_element, $.text, $.template_substitution, $.comment)),
        $.close_tag,
      ),
      $.open_tag, // void / self-closing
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
      $.event_binding,
      $.directive_attribute,
      $.regular_attribute,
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
    attribute_name: $ => /[a-zA-Z_@][a-zA-Z0-9-:]*/,
    attribute_value: $ => choice(
      $.string,
      $.template_substitution,
    ),
    text: $ => /[^<${`]+/,
    comment: $ => seq("<!--", /[^>]*/, "-->"),
    doctype: $ => seq(/<!doctype/i, /[^>]*/, ">"),
    expression: $ => /[^}]+/,
    string: $ => choice(
      seq('"', /[^"]*/, '"'),
      seq("'", /[^']*/, "'"),
    ),
    identifier: $ => /[a-zA-Z_$][a-zA-Z0-9_$]*/,
  },
});
