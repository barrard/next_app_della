const withSass = require("@zeit/next-sass");

module.exports =
  /* withSass({ */

  {
    webpack: function(config) {
      // config.plugins = config.plugins.filter(
      //   (plugin) => (plugin.constructor.name !== 'UglifyJsPlugin')
      // )
      // config.externals.push("fs");
      return config;
    },
    useFileSystemPublicRoutes: false
    // srcDir: 'next_app/'
  };
// })
