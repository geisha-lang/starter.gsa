# templates (`geisha-lang/templates`)

Official project scaffolding templates for `geisha new`.

## Available Templates

| Template | Description |
| --- | --- |
| `cli` | Command-line application (`src/main.gsa`, `src/core.gsa`, `tests/spec.gsa`) |
| `lib` | Reusable library package (`src/<name>.gsa`, `tests/spec.gsa`) |
| `wasm` | WebAssembly (`--target wasm32`) module (`[target.wasm32]` exports + `tests/spec.gsa`) |
| `web-js` | Web / ES Module (`--target js`) app with `.d.ts` declarations, `web/index.html`, and `tests/spec.gsa` |

## Usage

```sh
# List templates
geisha new --list-templates

# Scaffold a new project (default template: cli)
geisha new my_app
geisha new --template lib my_lib
geisha new --template wasm my_wasm
geisha new --template web-js my_web

# Use a custom template repository or direct Git URL
geisha new --template-repo https://github.com/my-org/geisha-templates --template my_tpl my_app
geisha new --template https://github.com/my-org/single-template.git my_app
```

## Placeholder Convention

When `geisha new` copies a template into `<dir>`, both `{{pkg_name}}` and `__PKG_NAME__` in file contents and file/directory names are replaced with the sanitized package identifier derived from `<dir>`.
