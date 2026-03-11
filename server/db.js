const { Pool } = require("pg")
const pool = new Pool({
user:process.env.USER_NAME,
host:process.env.HOST,
database:process.env.data_base,
password:process.env.PASS,
port:process.env.PORT
})

module.exports = pool