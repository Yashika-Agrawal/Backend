//For standardization, use classes
class ApiResponse{
    static ok(res, message, data=null){
        return res.status(200).json({
            success:true, message, 
            data
        })
    }
    static created(res, message, data=null){
        return res.status(201).json({
            success:true, message, 
            data
        })
    }
    static noContent(res){
        return res.status(204).send();
    }
}
export default ApiResponse;

//Keeping method static means you can call it witout creating object
// We can call function directly with class ApiResponse.ok instead of calling from class objects