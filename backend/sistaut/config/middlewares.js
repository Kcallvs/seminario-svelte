const bodyParser = require('body-parser')
const cors = require('cors')

module.exports = app => {
    app.use(bodyParser.json())
    app.use(bodyParser.text())
    app.use(bodyParser.urlencoded({ extended: true }))
    //app.use(bodyParser.raw({
    //    type: ['image/png', 'image/jpg', 'image/jpeg'],
    //    limit: '5mb'
    //}));

    app.use(cors({
        origin: '*'
    }))
}