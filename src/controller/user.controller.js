import userService from "../services/user.service.js";
import { APIError } from "../utils/error.utils.js";
import { Response } from "../utils/response.utils.js";
import { StatusCode } from "../utils/statuscode.utils.js";

export class userController {
    static async create(request, response, next) {
        const data = request.body;
        const result = await userService.create(data);
        if(!result.success){
            return  next(  new APIError(StatusCode.SERVER_ERROR, "Unable to create user"));
        }
        return Response.Send(response, StatusCode.OK, "Success", result.data);
    }

    static async convertJsonDataToText(request, response, next) {
        const data = request.body;
        const jsonString = JSON.stringify(data);
        return Response.Send(response, StatusCode.OK, "Success", jsonString);
    
    }
}