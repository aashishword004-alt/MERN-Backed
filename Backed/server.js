let express = require('express')
let bodyParser = require('body-parser')
let app = express()
app.use(bodyParser.urlencoded({'extended' : true}))
app.use(bodyParser.json())



app.get('/home',(req,res) =>{
    res.status(200).json("Server Response Proper Way ")
    
})


const Port = 5000
app.listen(Port,() =>{
    console.log(`Server is Running on ${Port}`)
})