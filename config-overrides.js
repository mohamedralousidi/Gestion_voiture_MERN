const { override, addWebpackPlugin } = require('customize-cra');
const webpack = require('webpack');
const path = require('path');

module.exports = override(
  (config) => {
    config.resolve = {
      ...config.resolve,
      extensions: ['.js', '.jsx', '.json', '.mjs'],
      fallback: {
        process: require.resolve('process/browser.js'),
        stream: require.resolve('stream-browserify'),
        crypto: require.resolve('crypto-browserify'),
        os: require.resolve('os-browserify'),
        util: require.resolve('util/'),
      },
    };

    return config;
  },
  addWebpackPlugin(
    new webpack.ProvidePlugin({
      process: 'process/browser.js', // ✅ Extension ajoutée ici aussi
    })
  )
);
