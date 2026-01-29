import express from 'express'
import mongoose from 'mongoose';
import{UserRagister} from './Controllers/User.js'

const app = express()
app.use(express.urlencoded({ extended: true }))

mongoose.connect(`mongodb+srv://paswanrambaboo3_db_user:7QBdcQhKrcnjfxxS@cluster0.tdh4a5d.mongodb.net/`, {
    dbName: "MrFirstProject_Run"   // jo  name jahan  dalege bahi mongodb me database mein create hoga
}).then(() => console.log("Mongodb connect ...!")).catch((error) => console.log(error))

app.get('/', (req, res) => {
    res.render('index.ejs')
})

app.post('/form-submit', UserRagister)
const port = 1000;
app.listen(port, () => console.log(`server is running on port ${port}`))