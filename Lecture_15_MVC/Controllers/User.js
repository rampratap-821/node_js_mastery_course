import { User } from "../Models/User.js";

export const  UserRagister  = async(req, res) => {
    try {
        let user = await User.create(req.body)
        res.json({
            message: "user created sucessfully",
            Newuser: user,
            sucess:true
        })
    }catch(error){
         res.json({
            message: error.message
        })
    }
   
}