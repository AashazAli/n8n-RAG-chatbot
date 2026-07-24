return items.map(item => {
  const base64Data = item.json.data;

  const text = Buffer.from(base64Data, 'base64').toString('utf8');

  return {
    json: {
      pageContent: text,
      metadata: {
        filename: item.json.fileName,   // ✅ per-item filename
        path: item.json.directory,      // ✅ per-item directory
        source: 'Github'
      }
    }
  };
});
