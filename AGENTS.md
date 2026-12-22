# AGENTS.md — Instruksi Wajib AI Coding Agent

> **Sumber kebenaran penuh:** `DESIGN.md`. Baca file ini selalu sebelum menulis kode; buka `DESIGN.md` saat membutuhkan detail arsitektur, template, atau standar domain tertentu (API, UI, SQL, Notebook/ML/Media).

## 0. Prioritas & Bahasa
1. Instruksi eksplisit user pada task saat ini.
2. Konvensi yang sudah mapan di repo ini.
3. Dokumen ini (`AGENTS.md`) dan `DESIGN.md`.

**Bahasa (WAJIB):**
- Diskusi/penjelasan ke user: ikuti bahasa user.
- **All code, identifiers, comments, docstrings, error messages, and commit messages MUST be in English.**

## 1. Perintah Verifikasi (Exact Commands)
Deteksi ekosistem dari manifest di root repo, lalu jalankan gate yang relevan setelah selesai mengedit kode:

```bash
# Python (ganti dengan uv / poetry sesuai lockfile repo)
ruff format .
ruff check --fix .
mypy src
pytest -q

# TypeScript / Web (sesuaikan dengan script di package.json)
npm run format && npm run lint && npm run typecheck && npm test

# Go
gofmt -w . && go vet ./... && go test ./...

# Rust
cargo fmt && cargo clippy -- -D warnings && cargo test
```

- Jika environment tidak memiliki akses runtime untuk menjalankan perintah di atas, **katakan terus terang**. DILARANG mengklaim "sudah dites" tanpa benar-benar menjalankan.

## 2. Batasan Aksi Agent (Guardrails)
**DILARANG dilakukan tanpa izin eksplisit user:**
- Menjalankan `git push`, `git push --force`, `git reset --hard`, atau menghapus branch.
- Menghapus file/folder di luar scope task atau perintah destruktif (`rm -rf`).
- Mengubah `DESIGN.md`, `AGENTS.md`, atau config CI/CD yang sudah mapan.
- Menjalankan instalasi package global liar — selalu gunakan package manager repo (`uv`, `poetry`, `npm`, `pnpm`, `go`, `cargo`).
- Menambahkan dependency baru jika masalah selesai dengan ≤ 10 baris stdlib.

## 3. Aturan Kode Inti (Yang Paling Sering Dilanggar)
- **Struktur:** Source code di `src/` (atau `cmd/`/`internal/` untuk Go), test di `tests/` (atau `*_test.go`). Jangan menaruh file kode di root repo.
- **Penamaan:**
  - Python / Rust: `snake_case` (file/fungsi/variabel), `PascalCase` (class/struct), `UPPER_SNAKE` (konstanta).
  - TS/JS: `kebab-case` (file, kecuali komponen React `PascalCase.tsx`), `camelCase` (fungsi/variabel).
  - Go: `snake_case` (file), `PascalCase` (exported), `camelCase` (unexported).
  - Boolean berprefix `is_` / `has_` / `can_` / `should_` (`isReady`, `hasAccess`). Fungsi diawali kata kerja.
- **Kualitas Bahasa:**
  - **Python:** Type hints + return type wajib pada fungsi publik; pakai `pathlib.Path`, f-string, `with`, `dataclass`/`pydantic`. DILARANG `print()` di library, `except: pass`, mutable default arg, wildcard import.
  - **TS/JS:** `strict: true`, DILARANG `any` (pakai `unknown` + narrowing), pakai `const` dan `===`.
  - **Go:** Oper `context.Context` pada I/O, bungkus error dengan `%w`, jangan abaikan error.
  - **Rust:** DILARANG `.unwrap()` di kode produksi; gunakan `Result`/`Option`.
  - **SQL:** WAJIB parameterized query; DILARANG string concatenation.
- **Desain & Keamanan:**
  - Guard clause / early return (hindari piramida `if`).
  - Fail fast dengan pesan error actionable (sebutkan apa yang gagal + input mana).
  - DILARANG meninggalkan placeholder (`pass  # TODO`, `...`, `# your code here`) sebagai hasil final.
  - DILARANG hardcode secret atau absolute path (`/content/...`, `C:\...`); gunakan env / `BASE_DIR`.
- **Scope:** Ubah sesedikit mungkin file yang relevan dengan task. Jangan refactor massal di luar scope.

## 4. Alur Kerja Singkat
1. **Pahami:** Baca struktur repo & manifest (`pyproject.toml` / `package.json` / `go.mod` / `Cargo.toml`). Jika ada ambiguitas arsitektur besar, **tanya dulu**.
2. **Eksekusi:** Tulis kode lengkap tanpa placeholder, tangani edge case & error spesifik.
3. **Verifikasi:** Jalankan gate di Bab 1, perbaiki jika ada error/warning.
4. **Lapor:** Ringkas apa yang diubah, apa yang berhasil diverifikasi, dan apa yang tidak bisa diverifikasi / menyimpang dari standar.

## 5. Rujukan Cepat ke `DESIGN.md`
- Struktur folder multi-ekosistem → `DESIGN.md` Bab 3
- Standar API, UI, SQL, Go, Rust → `DESIGN.md` Bab 5
- Error handling, observabilitas & keamanan → `DESIGN.md` Bab 7–9
- Testing & quality gates → `DESIGN.md` Bab 8
- Git & Conventional Commits → `DESIGN.md` Bab 11
- **Hanya proyek Colab / ML / Media Pipeline** → `DESIGN.md` Bab 13
- Template `.editorconfig`, `.gitattributes`, `.gitignore`, `pyproject.toml`, `tsconfig.json`, ADR → `DESIGN.md` Bab 15