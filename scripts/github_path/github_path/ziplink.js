const text = $input.first().json.text || '';

const githubRegex = /https:\/\/github\.com\/([^\/]+)\/([^\/]+)(?:\/tree\/([^\/]+)(\/(.+))?)?/i;

const match = text.match(githubRegex);

let zipLink = null;
let branch = 'master';
let subfolder = null;

if (match) {
    const owner = match[1];
    const repo = match[2];

    if (match[3]) branch = match[3];  // branch if specified
    if (match[5]) subfolder = match[5]; // subfolder path if specified

    zipLink = `https://github.com/${owner}/${repo}/archive/refs/heads/${branch}.zip`;
}

return [{
    json: {
        originalText: text,
        zipLink,
        branch,
        subfolder,   // use later to filter files after decompression
        isGithub: zipLink !== null
    }
}];

