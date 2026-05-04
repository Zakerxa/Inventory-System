const mix = require('laravel-mix');


mix.options({
    progress: false
});

mix.js('resources/js/app.js', 'public/js')
    .vue()
    .extract(['vue', 'vuetify', 'axios'])
    .sass('resources/sass/app.scss', 'public/css')
    .options({
        processCssUrls: false,
        postCss: [
            require('postcss-calc')({ warnWhenCannotResolve: false })
        ]
    });

if (mix.inProduction()) {
    mix.version();
}

mix.webpackConfig({
    stats: {
        children: false,
        warnings: false
    },
    performance: {
        hints: false
    }
});