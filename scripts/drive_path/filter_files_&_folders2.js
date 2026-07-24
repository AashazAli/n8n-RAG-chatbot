// ✅ All common code file extensions
const codeRegex = /\.(js|mjs|cjs|ts|tsx|jsx|html?|css|scss|sass|less|vue|svelte|py|java|kt|kts|scala|go|rb|php|pl|lua|c|h|cpp|hpp|cc|cxx|rs|swift|m|mm|asm|s|jsonc?|ya?ml|toml|ini|env|xml|dockerfile|tf|tfvars|sh|bash|ps1|gradle|pom|make|mk|cmake|ninja|dart|sql|prisma|hs|ml|mli|clj|cljs|cljc|elm|ex|exs|proto|wgsl|glsl|vert|frag|v|sv|json)$/i;

const folders = [];
const codeFiles = [];

// ✅ Loop over ALL items coming into the node (initial folder + subfolders from loop)
for (const item of $input.all()) {
    const files = item.json.files || [];

    for (const file of files) {
        const name = String(file.name || '').trim();
        const mime = String(file.mimeType || '').trim();
        const id = file.id;

        if (!name || !id) continue;

        // 📁 FOLDER
        if (mime === 'application/vnd.google-apps.folder') {
            folders.push({
                folderId: id,
                folderName: name,
                mimeType: mime,
                source: 'drive'
            });
            continue;
        }

        // 📄 CODE FILE
        if (codeRegex.test(name)) {
            codeFiles.push({
                fileId: id,
                fileName: name,
                mimeType: mime,
                source: 'drive'
            });
        }
    }
}

// ✅ RETURN ONE ITEM with all folders and code files
return [{
    json: {
        folders,
        codeFiles,
        totalFolders: folders.length,
        totalCodeFiles: codeFiles.length
    
    }
}];
