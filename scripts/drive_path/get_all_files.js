// 1. Initialize the bucket
let allFiles = [];

// 2. Get sessionId from the very first trigger
// Use optional chaining to prevent errors if the trigger hasn't run
const sessionId = $('When chat message received').first().json.sessionId || null;

// 3. Process ALL items currently entering THIS node
// $input.all() replaces the need to reach back to historical data manually
// and ensures everything passed to this node is captured.
const currentInputItems = $input.all();

// 4. Extract files from every input item
for (const item of currentInputItems) {
  // Access codeFiles from the current item's JSON
  const files = item.json.codeFiles || [];
  
  for (const file of files) {
    if (file.fileId) {
      allFiles.push({
        json: {
          sessionId: sessionId,
          fileId: file.fileId,
          fileName: file.fileName,
          mimeType: file.mimeType
        }
      });
    }
  }
}

// 5. Final safety: remove duplicates based on fileId
const seen = new Set();
const uniqueFiles = allFiles.filter(item => {
  const duplicate = seen.has(item.json.fileId);
  seen.add(item.json.fileId);
  return !duplicate;
});

return uniqueFiles;