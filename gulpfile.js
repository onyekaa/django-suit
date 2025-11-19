'use strict';

const gulp = require('gulp');
const postcss = require('gulp-postcss');
const browserSync = require('browser-sync');
const reload = browserSync.reload;
const plumber = require('gulp-plumber');

const config = {
    djangoHost: 'localhost',
    djangoPort: 8000,
    jsPort: 8001,
    watchCssFiles: 'suit/css/**/*.css',
    cssOutputDir: 'suit/static/suit/css/',
    watchHtmlFiles: [
        'suit/templates/**/*.html',
        'demo/demo/templates/**/*.html'
    ],
    watchJsFiles: 'suit/static/suit/js/**/*.js'
};

gulp.task('styles', function () {
    return gulp.src('suit/css/main.css')
        .pipe(plumber())
        .pipe(postcss())
        .pipe(gulp.dest(config.cssOutputDir))
        .pipe(reload({stream: true}));
});

gulp.task('watch', function () {
    browserSync({
        port: config.jsPort,
        ui: false,
        notify: false,
        ghostMode: false,
        https: false,
        startPath: '/admin/',
        proxy: {
            target: config.djangoHost + ':' + config.djangoPort
        }
    });

    gulp.watch(config.watchCssFiles, gulp.series('styles'));
    gulp.watch(config.watchHtmlFiles).on('change', reload);
    gulp.watch(config.watchJsFiles).on('change', reload);
});

gulp.task('default', gulp.series('styles', 'watch'));
