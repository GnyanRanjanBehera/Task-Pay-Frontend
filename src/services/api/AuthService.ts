import apiClient from "@/config/ApiClient";
import { ApiUrls } from "@/config/ApiUrls";
import type { ApiResponseModel } from "@/lib/auth/models/ApiResponseModel";
import type { UserModel } from "@/lib/auth/models/UserModel";

class AuthService {

    async sendOTP(): Promise<ApiResponseModel> {
        const response = await apiClient.post(ApiUrls.AUTH.LOGIN);
        return response.data;
    }

    async verifyOTP(): Promise<UserModel> {
        const response = await apiClient.post(ApiUrls.AUTH.LOGIN,);
        return response.data;
    }
}

const authService = new AuthService();
export default authService;