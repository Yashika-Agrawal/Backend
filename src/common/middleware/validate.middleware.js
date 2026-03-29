import ApiError from "../utils/api-error.js"

const validate = (DtoClass)=>{
    return (req,res,next) =>{
        const {errors,value}=DtoClass.validate(req.body)
        if(errors)
        {
            return ApiError.BadRequest(errors.join(";"))
        }
        req.body=value; //Mandatory to send only validated data
        next();
}
}

export default validate;