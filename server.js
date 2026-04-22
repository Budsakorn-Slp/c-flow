const express = require('express');
const path = require('path');
const server_config = require('./server_config');
const port = process.env.PORT || 3000;
const app = express();

app.use(express.static(__dirname + '/dist'));

app.get('*', function (request, response) {
    response.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
});

app.listen(port);
console.log('Server started on port ' + port);
