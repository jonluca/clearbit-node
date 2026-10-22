'use strict';

var gulp  = require('gulp');
var spawn = require('child_process').spawn;
var argv  = require('yargs').argv;

function run(script, args) {
  return spawn(process.execPath, [require.resolve(script)].concat(args), {
    stdio: 'inherit'
  });
}

gulp.task('lint', function () {
  return run('jshint/bin/jshint', ['src', 'test', 'gulpfile.js', '--reporter=' + require.resolve('jshint-stylish')]);
});

gulp.task('test', function () {
  var args = ['--reporter=lcov', '--reporter=text', process.execPath,
    require.resolve('mocha/bin/mocha.js'), 'test/**/*.js'];
  if (argv.grep) args = args.concat(['--grep', argv.grep]);
  return run('nyc/bin/nyc.js', args);
});
