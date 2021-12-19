let path = require('path')
let webpack = require('webpack')

let HtmlWebpackPlugin = require('html-webpack-plugin')
let CopyWebpackPlugin = require('copy-webpack-plugin')
let HtmlWebpackInlineSourcePlugin = require('html-webpack-inline-source-plugin')

let Dotenv = require('dotenv-webpack')

const srcPath = (subdir) => {
    return path.join(__dirname, "src", subdir);
}

module.exports = {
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
                loader: "style-loader!css-loader"
            },
            {
                test: [/\.bmp$/, /\.gif$/, /\.jpe?g$/, /\.png$/, /\.svg$/],
                loader: require.resolve('url-loader'),
                options: {
                    limit: 10000,
                    name: 'static/media/[name].[hash:8].[ext]',
                },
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
