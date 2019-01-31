const withLess = require('@zeit/next-less')
const less_to_js = require('less-vars-to-js');
const fs = require('fs')
const path = require('path')


const theme_variables = less_to_js(
  fs.readFileSync(
    path.resolve(__dirname,"./next_app/assets/less/antd-custom.less"),
    "utf8"
  )
)

// fix: prevents error when .less files are required by node
if (typeof require !== 'undefined') {
  require.extensions['.less'] = (file) => {}
}



module.exports = withLess({
  lessLoaderOptions: {
    javascriptEnabled: true,
    modifyVars:theme_variables

  },
  // useFileSystemPublicRoutes: false

})