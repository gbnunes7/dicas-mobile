import axiosInstance from "../axios";
import { User } from "../types/user";

interface CreateSessionRequest {
  cpf: string;
  password: string;
}

interface CreateSessionResponse {
  message: string;
  accessToken: string;
  user: User
}

const createSession = async (
  data: CreateSessionRequest
): Promise<CreateSessionResponse> => {
  const res = await axiosInstance.post<CreateSessionResponse>(
    "/auth/session",
    data
  );
  return res.data;
};

export default createSession;
