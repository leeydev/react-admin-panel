const express = require('express');
const app = express();
app.get('/', (req, res) => res.json({message:'react-admin-panel running',version:'1.0.0'}));
app.listen(3000, () => console.log('react-admin-panel listening'));
module.exports = app;
