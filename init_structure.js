var fs = require('fs');
var dir = './backend';

if (!fs.existsSync(dir)){
    fs.mkdirSync(dir);
}

var subdirs = ['config', 'controllers', 'middlewares', 'models', 'routes', 'utils'];

subdirs.forEach(subdir => {
    var path = dir + '/' + subdir;
    if (!fs.existsSync(path)){
        fs.mkdirSync(path);
    }
});

// Create app.js
fs.writeFileSync(dir + '/app.js', '');
