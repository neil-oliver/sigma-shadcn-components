module.exports = {
  webpack: function (config) {
    config.ignoreWarnings = [/Failed to parse source map/];
    return config;
  },
};
