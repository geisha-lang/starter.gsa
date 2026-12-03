# starter.sdr (`sidra-lang/starter.sdr`)

Official project starter templates and standalone `sidra-starter` CLI for Sidra (kept out of the core `sidra.sdr` compiler repository to keep the compiler binary slim).

## Available Templates

| Template | Description |
| --- | --- |
| `cli` | Command-line application (`src/main.sdr`, `src/core.sdr`, `tests/spec.sdr`) |
| `lib` | Reusable library package (`src/<name>.sdr`, `tests/spec.sdr`) |
| `wasm` | WebAssembly GC (`--target wasm-gc`) module (`[target.wasm-gc]` exports + `.mjs`/`.d.ts` glue + `tests/spec.sdr`) |
| `web-js` | Web / ES Module (`--target js`) app with `.d.ts` declarations, `web/index.html`, and `tests/spec.sdr` |
| `cf-worker` | Cloudflare Workers (`--target wasm-gc`) app with `cloudflare.sdr`, `src/worker.mjs`, `wrangler.jsonc`, and `tests/spec.sdr` |

## Usage

```sh
# Clone once (or put bin/sidra-starter on your PATH)
git clone https://github.com/sidra-lang/starter.sdr.git ~/.sidra/starter
ln -sf ~/.sidra/starter/bin/sidra-starter ~/.local/bin/sidra-starter

# List available templates
sidra-starter --list-templates

# Scaffold a new project (default template: cli)
sidra-starter my_app
sidra-starter --template lib my_lib
sidra-starter --template wasm my_wasm
sidra-starter --template web-js my_web
sidra-starter --template cf-worker my_worker

# Use a custom template repository or direct Git URL
sidra-starter --template-repo https://github.com/my-org/my-starter --template my_tpl my_app
sidra-starter --template https://github.com/my-org/single-template.git my_app
```

## Safety & Conventions

- **Placeholders**: `{{pkg_name}}` and `__PKG_NAME__` in UTF-8 text files and entry names are replaced with a strictly normalized Sidra identifier (`[a-z_][a-z0-9_]*`, automatically prefixing leading digits and Sidra lexer keywords such as `in`, `let`, `def`).
- **Binary & permissions**: files containing NUL (`0x00`) or non-UTF-8 bytes are copied verbatim without substitution, and POSIX executable permission bits (`0755`) are preserved.
- **Pre-flight validation**: checks for rendered-path self-collisions, existing file/directory conflicts, and symlinks/junctions before writing a single file.
