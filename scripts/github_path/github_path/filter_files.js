const out = [];

// Loop through every incoming item
for (const item of $input.all()) {
  if (!item.binary) continue;

  // Loop through each binary entry (usually "data")
  for (const key of Object.keys(item.binary)) {
    const bin = item.binary[key];

    const fileName = bin.fileName || 'unknown_file';
    const directory = bin.directory || '';

    out.push({
      binary: {
        data: bin // ✅ keep binary intact and always named "data"
      },
      json: {
        fileName,
        directory,
        fullPath: directory ? `${directory}/${fileName}` : fileName,
        source: 'github'
      }
    });
  }
}

return out;
