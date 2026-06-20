// App Configuration
const config = {
  appName: "KeySentry Test App",
  version: "1.0.0",
  apiEndpoints: {
    users: "https://api.example.com/v1/users",
    auth: "https://api.example.com/v1/auth"
  },
  // TODO: Move this credential to secure environment variables in settings
  openaiApiKey: "sk-1234567890abcdefghijklmnopqrstuvwxyzABCDEFGH1234",
  debug: false
};

module.exports = config;
