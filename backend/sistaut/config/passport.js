const { authSecret } = require('../.env')
const passport = require('passport')
const passportJwt = require('passport-jwt')
const { Strategy, ExtractJwt } = passportJwt

module.exports = app => {
    const params = {
        secretOrKey: authSecret,
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    }
   
    const strategy = new Strategy(params, (payload, done) => {
        //console.log(JSON.stringify(payload))
        //console.log(params.jwtFromRequest)
        /*app.db('usuarios')
            .where({ idusuario: payload.idusuario })
            .first()
            .then*/
            (user => {
                if (user) {
                    done(null, { idusuario: user.idusuario, email: user.email })
                } else {
                    done(null, false)
                }
            })
            .catch(err => done(err, false))
    })

    passport.use(strategy)

    return {
        initialize: () => passport.initialize(),
        authenticate: () => passport.authenticate('jwt', { session: false }),
    }
}