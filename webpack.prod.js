const path = require('path');
const webpack = require('webpack');
const Merge = require('webpack-merge');
const CleanWebpackPlugin = require('clean-webpack-plugin');
const UglifyJSPlugin = require('uglifyjs-webpack-plugin');
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
const CopyWebpackPlugin = require('copy-webpack-plugin');
const CommonConfig = require('./webpack.common.js');

const context = path.resolve(__dirname, 'src');

module.exports = Merge(CommonConfig, {
    devtool: 'source-map',
    entry: {
        app: [path.resolve(context, './index')],
    },
    output: {
        filename: '[name].[chunkhash].js',
    },
    node: {
        fs: 'empty',
    },
    module: {
        rules: [],
    },
    plugins: [
        new BundleAnalyzerPlugin(),
        new CleanWebpackPlugin(['dist']),
        new CopyWebpackPlugin(
            [
                { from: 'public/assets/images', to: 'assets/images' },
                { from: 'public/assets/fonts', to: 'assets/fonts' },
                { from: 'public/assets/js', to: 'assets/js' },
                { from: 'public/style.css', to: '' },
                { from: 'public/pagination.min.css', to: '' },
                { from: 'public/fullcalendar.min.css', to: '' },
                { from: 'public/font.css', to: '' },
            ],
            { ignore: [] },
        ),
    ],
});
