const text = $input.first().json.chatInput;

return [{
  json: {
    text,
    isGithub: /https:\/\/github\.com\//i.test(text),
    isDrive: /https:\/\/drive\.google\.com\/drive\/folders\//i.test(text)
  }
}];
