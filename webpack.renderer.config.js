const rules = require('./webpack.rules');

rules.push({
  test: /\.css$/,
  use: [{ loader: 'style-loader' }, { loader: 'css-loader' }],
});

module.exports = {
  // Put your normal webpack config below here
  module: {
    rules,
  },
};
module.exports = {
  // ... الإعدادات الموجودة مسبقاً
  target: 'electron-renderer', // أضف هذا السطر أو عدله
  module: {
    rules: require('./webpack.rules'),
  },
};