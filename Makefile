TREE_SITTER_CLI ?= npx tree-sitter-cli

.PHONY: generate test parse build-wasm clean

generate:
	$(TREE_SITTER_CLI) generate

test: generate
	$(TREE_SITTER_CLI) test

parse: generate
	$(TREE_SITTER_CLI) parse $(file)

build-wasm: generate
	$(TREE_SITTER_CLI) build --wasm

clean:
	rm -f src/parser.c
	rm -rf build
