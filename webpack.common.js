const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');

const context = path.resolve(__dirname, 'src');

module.exports = {
    output: {
        path: path.resolve(__dirname, './dist'),
        publicPath: '/',
    },
    module: {
        rules: [
            { test: /\.js$/, exclude: /node_modules/, loader: 'babel-loader' },
            {
                test: /\.s[ac]ss$/i,
                use: [
                    // Creates `style` nodes from JS strings
                    'style-loader',
                    // Translates CSS into CommonJS
                    'css-loader',
                    // Compiles Sass to CSS
                    'sass-loader',
                ],
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader'],
            },
        ],
    },
    resolve: {
        alias: {
            Lib: path.resolve(context, 'lib'),
            Middlewares: path.resolve(context, 'middlewares'),
            Wording: path.resolve(context, 'wording'),
        },
        extensions: ['.js', '.json', '.scss'],
    },
    plugins: [
        new HtmlWebpackPlugin({ template: './public/index.ejs' }),
        new webpack.optimize.CommonsChunkPlugin({
            name: 'vendor',
            minChunks(module) {
                return module.context && module.context.indexOf('node_modules') !== -1;
            },
        }),
        new webpack.optimize.CommonsChunkPlugin({
            name: 'app',
            async: true,
        }),
        new webpack.optimize.ModuleConcatenationPlugin(),
    ],
};
