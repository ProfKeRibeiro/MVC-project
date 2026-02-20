const express = require('express')
const path = require('path')

//const eventRoutes = require('./routes/eventRoutes')

const app = express()

app.use(express.static(path.join(__dirname, '../../frontend')))

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))


app.get('/', (req, res)=>{
    res.send('servidor funcionando...')
})

//app.use('/', eventRoutes)

module.exports = app;

