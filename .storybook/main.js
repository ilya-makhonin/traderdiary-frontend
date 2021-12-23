module.exports = {
    stories: [
        '../src/**/*.stories.tsx',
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
            "trader-diary-app": (__dirname + '/src/trader-diary-app/index').replace('.storybook/' , ''),
        }

        config.resolve.extensions.push('.ts', '.tsx')

        return config
    },
}
