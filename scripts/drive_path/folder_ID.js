// Get the input from chat
const input = $input.first().json.text || "";

// Match the Drive folder ID from URL
const match = input.match(/\/folders\/([a-zA-Z0-9_-]+)/);

if (!match) {
    return [{
        json: {
            folderId: null,
            folderName: null,
            error: "No valid Drive folder URL detected"
        }
    }];
}

// Extract folder ID
const folderId = match[1];

// Optional: extract folder name from URL path (last part of path)
const pathParts = input.split('/');
const folderName = pathParts[pathParts.length - 1] || null;

return [{
    json: {
        folderId,
        folderName
    }
}];
