; queries/injections.scm — Inyecta esta gramática cuando se detecta html`...` o raw(`...`) en JS/TS
;
; Esta gramática es un lenguaje de inyección: no se usa como lenguaje
; primario de un archivo, sino que se inyecta dentro de JS/TS cuando
; aparece un tagged template `html\`...\`` o una llamada `raw(\`...\`)`.

; html`...` — tagged template directo
(call_expression
  function: (identifier) @tag_name
  (#eq? @tag_name "html")
  arguments: (template_string) @elur_template)

; raw(`...`) — función que envuelve un template literal
(call_expression
  function: (identifier) @tag_name
  (#eq? @tag_name "raw")
  arguments: (arguments (template_string) @elur_template))

; También cubre el caso donde html se usa sin paréntesis (tagged template directo)
(template_string
  (#has-parent? "template")
  ) @elur_template
