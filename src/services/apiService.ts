import axios from 'axios';
import { BASE_URL, LOGIN, SAVE_REACTION } from '../constants/APIURL';

export interface LoginResponse {
  token: string;
  branch: string;
}

export interface FeedbackResponse {
  ok: boolean;
}

export const login = async (
  username: string,
  password: string,
): Promise<LoginResponse> => {
  const response = await axios.post<LoginResponse>(`${BASE_URL}${LOGIN}`, {
    username,
    password,
  });

  return response.data;
};

export const submitFeedback = async (
  token: string,
  rating: number,
): Promise<FeedbackResponse> => {
  const response = await axios.post<FeedbackResponse>(
    `${BASE_URL}${SAVE_REACTION}`,
    { rating },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
    },
  );

  return response.data;
};