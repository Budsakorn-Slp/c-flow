const path = require('path');
const webpack = require('webpack');
const Merge = require('webpack-merge');
const CommonConfig = require('./webpack.common.js');

const context = path.resolve(__dirname, 'src');

module.exports = Merge(CommonConfig, {
    devtool: 'eval-source-map',
    entry: {
        app: ['react-hot-loader/patch', path.resolve(context, './index')],
    },
    output: {
        filename: '[name].js',
    },
    node: {
        fs: 'empty',
    },
    module: {
        rules: [{ test: /\.js$/, exclude: /node_modules/, enforce: 'pre', loader: 'eslint-loader' }],
    },
    plugins: [new webpack.HotModuleReplacementPlugin()],
    devServer: {
        contentBase: 'public',
        hot: true,
        historyApiFallback: true,
    },
});
