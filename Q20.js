const mysql = require('mysql');

const db = mysql.createConnection({
    host: 'localhost',
    name: "root",
    password: "",
    database: "Airlines"

})

db.connect()

function InsertFlight(fname, ffare, fd) {
    const sql = query("insert into Flight(flightName, fare,destination) values(?,?,?)")
    db.(sql, fname, ffare, fd)
}

function UpdateFlight(ffare, id) {
    update flights set ffare = ? where id = ?   
    (sql, ffare, id)
}

function DelFlight(id) {
    delete flights where id = ?   
    (sql, id)
}

function showFlight(ffare, id) {
    select * from flight
    (sql)
}