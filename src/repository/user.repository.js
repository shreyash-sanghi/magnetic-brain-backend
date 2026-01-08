import User from "../models/users.models.js";

class userRepository {
 static async createUser(data) {
    const user = await User.createUser(data);
    return user;
 }
   static async convertJsonToText(data) {
      const jsonString = JSON.stringify(data);
      return jsonString;
   }

}

export default userRepository;