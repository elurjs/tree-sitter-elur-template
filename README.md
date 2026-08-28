# tree-sitter-elur-template

Tree-sitter grammar for [Elur](https://elur.dev/) `html\`\`` tagged templates.

Provides syntax highlighting and structural parsing of Elur HTML tagged template
literals in **any** editor that supports Tree-sitter: Neovim, Helix, Zed, Emacs,
GitHub code viewer.

Parses elements, attributes (including `@event.modifier` bindings, `ref`/`show`/`hide`
directives) and `${...}` substitutions **inside quoted and unquoted attribute values**
(partial attribute interpolation, core ≥ 3.3).

## Install

```bash
npm install tree-sitter-elur-template
```

## Editor setup

### Neovim (nvim-treesitter)

```lua
-- Add to your nvim-treesitter config
local parser_config = require("nvim-treesitter.parsers").get_parser_configs()
parser_config.elur_template = {
  install_info = {
    url = "https://github.com/elurjs/tree-sitter-elur-template",
    files = { "src/parser.c" },
  },
  filetype = "typescript",
}
```

### Helix

```toml
# ~/.config/helix/languages.toml
[[grammar]]
name = "elur_template"
source = { git = "https://github.com/elurjs/tree-sitter-elur-template", rev = "main" }
```

### Zed

Add to `settings.json` or publish to the Zed extension registry.

## Development

```bash
npm install
npm run generate   # generate parser from grammar.js
npm test           # run corpus tests
```

## License

MIT
