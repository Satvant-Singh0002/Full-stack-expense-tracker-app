const {Sequelize}=require('sequelize');

const sequelize = new Sequelize('expense','root','sat2002',{
    host:'localhost',
    dialect:'mysql'
});

(async()=>{
    try {
        await sequelize.authenticate();
        console.log("connection established successfully");
        
    } catch (error) {
        console.log(error);
         console.log("unable to connect database");

        
    }
})();
module.exports=sequelize;