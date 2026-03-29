import Joi from "joi";

class BaseDto {
 static schema=Joi.object({})

 static validate(data)
 {
    //specific to Joi
    const {error, value}=this.schema.validate(data, {
        abortEarly: false, //All errors will come at once, instead of stopping at first error
        stripUnknown: true, //Only expected fields will come no extra fields in response ( DDOS Attack)
    })
    if(error)
    {
        const errors=error.details.map((d)=>d.message);
        return {errors, value:null}
    }
    return {errors:null, value}
 }
}
export default BaseDto;