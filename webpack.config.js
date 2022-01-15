let path = require('path')
let webpack = require('webpack')

let HtmlWebpackPlugin = require('html-webpack-plugin')
let CssMinimizerPlugin = require('css-minimizer-webpack-plugin') // "css-minimizer-webpack-plugin": "3.1.3"
// let MiniCssExtractPlugin = require('mini-css-extract-plugin')
// let CopyWebpackPlugin = require('copy-webpack-plugin')
// let HtmlWebpackInlineSourcePlugin = require('html-webpack-inline-source-plugin')

let Dotenv = require('dotenv-webpack')

const srcPath = (subdir) => {
    return path.join(__dirname, "src", subdir);
}

module.exports = {
    mode: 'production',
    devtool: 'source-map',
    entry: [
        '@babel/polyfill',
        './src/index.js'
    ],
    output: {
        path: path.join(__dirname, 'build'),
        filename: 'bundle.js',
    },
    resolve: {
        alias: {
            "trader-diary-app": srcPath('trader-diary-app/index'),
        },
    },
    devServer: {
        hot: true,
        port: 3000,
        historyApiFallback: true,
        headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, PATCH, OPTIONS",
            "Access-Control-Allow-Headers": "X-Requested-With, content-type, Authorization"
        },
    },
    module: {
        rules: [
            {
                test: /\.(js|mjs|jsx|ts|tsx)$/,
                include: path.join(__dirname, 'src'),
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                      presets: ['@babel/preset-env'],
                    }
                }
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader']
            },
            {
                test: /\.scss$/,
                use: ['style-loader', 'css-loader', 'sass-loader']
            },
            {
                test: [/\.bmp$/, /\.gif$/, /\.jpe?g$/, /\.png$/, /\.svg$/],
                use: [
                    {
                        loader: 'url-loader',
                        options: {
                            limit: 8000,
                            name: 'static/media/[name].[hash:8].[ext]',
                        },
                    }
                ],
                
            },
            {
                test: /\.(woff(2)?|ttf|otf)$/,
                use: [
                    {
                        loader: 'file-loader',
                        options: {
                            name: '[name].[ext]',
                            outputPath: 'fonts/'
                        }
                    }
                ]
            }
        ]
    },
    // optimization: {
    //     minimizer: [
    //         new CssMinimizerPlugin(),
    //     ],
    // },
    plugins: [
        new HtmlWebpackPlugin({
            template: './public/index.html',
            inlineSource: '.js$',
            inject: true,
            favicon: './public/favicon.ico',
            minify: true,
        }),

        new Dotenv({
            path: './.env',
            safe: true,
            allowEmptyValues: true,
            systemvars: true,
            silent: false,
            defaults: false
        }),
    ]
}
