// Collect all folders from all incoming items
const out = [];

for (const item of $input.all()) {
  const folders = item.json.folders || [];
  for (const f of folders) {
    out.push({
      json: {
        folderId: f.folderId,
        folderName: f.folderName
      }
    });
  }
}

// Return each folder as a separate item
return out;
