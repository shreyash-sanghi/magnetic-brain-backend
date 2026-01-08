import userRepository from "../repository/user.repository.js";
import { serviceResponse } from "../utils/serviceresponse.utils.js";

class userService {

    static async create(data) {
        const result = await userRepository.createUser(data);
        if(!result){
            return serviceResponse.failure(500, "Unable to create user");
        }
        return serviceResponse.success(201, "User created successfully", result);
    }
    static async convertJsonDataToText(data) {
     
            const jsonString = userRepository.convertJsonToText(data);
            if(!jsonString){
                return serviceResponse.failure(500, "Unable to convert json to text");
            }
            return serviceResponse.success(200, "Json converted to text successfully", jsonString);
      
    }
}
export default userService;