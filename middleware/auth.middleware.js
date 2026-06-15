const constant = require("../common/constants");

async function authentication(req, res, next){
    try{
        const { role } = req.body;
        if(role === constant.ADMIN_ROLE){
            next();
        }else{
            throw new Error("You are not authorized for this action")
        }
    }catch(err){
        throw err;
    }
}

module.exports = {
    authentication
}