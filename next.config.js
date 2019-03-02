// const withSass = require("@zeit/next-sass");
const withBundleAnalyzer = require("@zeit/next-bundle-analyzer");

module.exports =
withBundleAnalyzer({
  // {
    analyzeServer: ["server", "both"].includes(true),
    analyzeBrowser: ["browser", "both"].includes(true),
    bundleAnalyzerConfig: {
      server: {
        analyzerMode: 'static',
        reportFilename: '../bundles/server.html'
      },
      browser: {
        analyzerMode: 'static',
        reportFilename: '../bundles/client.html'
      }
    },
    webpack: function(config) {
      // config.plugins = config.plugins.filter(
      //   (plugin) => (plugin.constructor.name !== 'UglifyJsPlugin')
      // )
      // config.externals.push("fs");
      return config;
    },
    useFileSystemPublicRoutes: false
    // srcDir: 'next_app/'
  // };
})
