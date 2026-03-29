class ApiError extends Error{
    constructor(statusCode, message){
        super(message)
        this.statusCode=statusCode
        this.isOperational=true
        Error.captureStackTrace(this,this.constructor)
    }
    static BadRequest(message="Bad Request"){
        return new ApiError(400,message)
    }
    static Unauthorized(message="Unauthorized"){
        return new ApiError(401,message)
    }
}
export default ApiError
//we have constructor here bcoz we want to add extra info to Error , normal Error( "error")
//So ctor helps to accept custom values, store them in object 
//If you extend class you MUST usse super() before using 'this'

