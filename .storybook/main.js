const path = require('path')

module.exports = {
    stories: [
        '../src/**/*.stories.tsx',
    ],

    addons: [
        '@storybook/addon-links',
        '@storybook/addon-essentials',
    ],

    webpackFinal: async config => {
        config.module.rules.push({
            test: /\.(ts|tsx)$/,
            use: [
                {
                    loader: require.resolve('ts-loader'),
                },
            ],
        });

        config.resolve.alias = {
            ...config.resolve.alias,
            'trader-diary-app': path.resolve(__dirname, '../src/trader-diary-app/index'),
        }

        config.resolve.extensions.push('.ts', '.tsx')

        return config
    },
}
