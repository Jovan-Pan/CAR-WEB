const path = require('path');
module.exports = {
    devServer: {
        https: true,
    },
    publicPath: '/carform/',
    pluginOptions: {
        i18n: {
            locale: 'en',
            fallbackLocale: 'en',
            localeDir: 'locales',
            enableInSFC: false
        }
    },
    chainWebpack: config => {
        config.plugins.delete('prefetch');
    },
    configureWebpack: {
        devtool: 'source-map',
        resolve: {
            alias: {
                '@themeConfig': path.resolve(__dirname, 'theme.config.js'),
            }
        }
    },
    pwa: {
        name: 'CAR',
        themeColor: '#52a4d7',
        msTileColor: '#000000',
        start_url: '/carform/',
        appleMobileWebAppCapable: 'yes',
        appleMobileWebAppStatusBarStyle: 'black',
        workboxOptions: {
            exclude: [
                '_redirects',
                'web.config',
                /\.map$/, // source maps are too large to precache and not needed by users
            ],
        }
    },
    css: {
        loaderOptions: {
            sass: {
                additionalData: `$BACKGROUNDCOLOR: ${process.env.VUE_APP_BACKGROUND_COLOR || '#52a4d7'};`
            }
        }
    }
};
