{
  "targets": [
    {
      "target_name": "tree_sitter_elur_template_binding",
      "include_dirs": [
        "<!(node -p \"require('node-addon-api').include_dir\")",
        "src"
      ],
      "sources": [
        "bindings/node/binding.cc",
        "src/parser.c",
      ],
      "defines": [
        "NAPI_DISABLE_CPP_EXCEPTIONS",
      ],
      "cflags_c": [
        "-std=c99",
      ],
      "conditions": [
        [
          "OS!='win'",
          {
            "cflags": [
              "-Wall",
              "-Wextra",
            ]
          }
        ]
      ]
    }
  ]
}
