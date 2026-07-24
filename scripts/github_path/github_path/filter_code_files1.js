// ✅ Common code file extensions
const codeRegex = /\.(js|mjs|cjs|ts|tsx|jsx|html?|css|scss|sass|less|vue|svelte|py|java|kt|kts|scala|go|rb|php|pl|lua|c|h|cpp|hpp|cc|cxx|rs|swift|m|mm|asm|s|jsonc?|ya?ml|toml|ini|env|xml|dockerfile|tf|tfvars|sh|bash|ps1|gradle|pom|make|mk|cmake|ninja|dart|sql|prisma|hs|ml|mli|clj|cljs|cljc|elm|ex|exs|proto|wgsl|glsl|vert|frag|v|sv)$/i;

// Optional subfolder filter
const subfolder = $input.first()?.json?.subfolder || null;

const out = [];

for (const item of $input.all()) {
  if (!item.binary) continue;

  for (const key of Object.keys(item.binary)) {
    const bin = item.binary[key];

    const fileName = String(bin.fileName || '').trim();
    const directory = String(bin.directory || '').trim();

    if (!fileName) continue;

    // 🚫 Subfolder filter (if provided)
    if (subfolder) {
      if (
        !fileName.includes(subfolder) &&
        !directory.includes(subfolder)
      ) {
        continue;
      }
    }

    // 🚫 Code-only filter
    if (!codeRegex.test(fileName)) continue;

    // ✅ OUTPUT ONE FILE PER ITEM
    // ✅ RENAME BINARY KEY TO "data"
    out.push({
      binary: {
        data: bin
      },
      json: {
        fileName,
        directory,
        source: 'github'
      }
    });
  }
}

return out;
