
const express = require("express");
const app = express();

const consign = require("consign");

const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./docs/swagger");

const serverip = "localhost";
const port = 3000;

consign()
    .include("./config/passport.js")
    .include("./config/middlewares.js")
    .include("./api")
    .include("./config/routes.js")
    .into(app);

// DOCUMENTAÇÃO DA API
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument)
);

app.listen(port, serverip, () => {
    console.log("Back-End do SistAut Executando...");
});
