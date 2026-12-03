# starter.gsa (`geisha-lang/starter.gsa`)

Official project starter templates and standalone `geisha-starter` CLI for Geisha (kept out of the core `geisha.gsa` compiler repository to keep the compiler binary slim).

## Available Templates

| Template | Description |
| --- | --- |
| `cli` | Command-line application (`src/main.gsa`, `src/core.gsa`, `tests/spec.gsa`) |
| `lib` | Reusable library package (`src/<name>.gsa`, `tests/spec.gsa`) |
| `wasm` | WebAssembly GC (`--target wasm-gc`) module (`[target.wasm-gc]` exports + `.mjs`/`.d.ts` glue + `tests/spec.gsa`) |
| `web-js` | Web / ES Module (`--target js`) app with `.d.ts` declarations, `web/index.html`, and `tests/spec.gsa` |
| `cf-worker` | Cloudflare Workers (`--target wasm-gc`) app with `cloudflare.gsa`, `src/worker.mjs`, `wrangler.jsonc`, and `tests/spec.gsa` |

## Usage

```sh
# Clone once (or put bin/geisha-starter on your PATH)
git clone https://github.com/geisha-lang/starter.gsa.git ~/.geisha/starter
ln -sf ~/.geisha/starter/bin/geisha-starter ~/.local/bin/geisha-starter

# List available templates
geisha-starter --list-templates

# Scaffold a new project (default template: cli)
geisha-starter my_app
geisha-starter --template lib my_lib
geisha-starter --template wasm my_wasm
geisha-starter --template web-js my_web
geisha-starter --template cf-worker my_worker

# Use a custom template repository or direct Git URL
geisha-starter --template-repo https://github.com/my-org/my-starter --template my_tpl my_app
geisha-starter --template https://github.com/my-org/single-template.git my_app
```

## Safety & Conventions

- **Placeholders**: `{{pkg_name}}` and `__PKG_NAME__` in UTF-8 text files and entry names are replaced with a strictly normalized Geisha identifier (`[a-z_][a-z0-9_]*`, automatically prefixing leading digits and Geisha lexer keywords such as `in`, `let`, `def`).
- **Binary & permissions**: files containing NUL (`0x00`) or non-UTF-8 bytes are copied verbatim without substitution, and POSIX executable permission bits (`0755`) are preserved.
- **Pre-flight validation**: checks for rendered-path self-collisions, existing file/directory conflicts, and symlinks/junctions before writing a single file.
