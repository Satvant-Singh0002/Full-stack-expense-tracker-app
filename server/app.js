const express = require('express');
const app = express();
const expenseRoute=require('./Routes/expenseRoute');
const expenseModels=require('./models/expenseModels');
const db=require('./utils/db-connection');
app.use(express.json());
const cors=require('cors');
app.use(cors());

app.use('/expense',expenseRoute);
const port =5000;
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})
db.sync({alter:true}).then(()=>{

}).catch((error)=>{
    console.log(error);
})