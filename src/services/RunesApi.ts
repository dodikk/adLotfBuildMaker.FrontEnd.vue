import { useAuth } from "@/composables/useAuth";
import type { PostRuneDto, PutRuneDto } from "@/DTOs/Rune";
import axios from "axios";

const DEV_API_HOST = "http://localhost:5082";
const API_HOST = import.meta.env.VITE_API_BASE_URL || DEV_API_HOST;

const { isAuthenticated, user } = useAuth();

function buildHttpClient() {
  //
  // TODO: apply axios interceptor and token refreshing
  // https://axios.rest/pages/advanced/authentication
  //
  const runesApi = axios.create({
    baseURL: `${API_HOST}`,
    headers: {
      Authorization: `Bearer ${user.value?.access_token}`,
    },
  });

  return runesApi;
}

export async function deleteRuneAsync(runeId: string | string[] | undefined) {
  if (!isAuthenticated) {
    return null;
  }

  const runesApi = buildHttpClient();

  const absEndpointUrl = `${API_HOST}/api/v1/runes/${runeId}`;
  const response = await runesApi.delete(absEndpointUrl);

  return response;
}

export async function deleteMultipleRunesAsync(multipleIDs: string[]) {
  if (!isAuthenticated) {
    return null;
  }

  const runesApi = buildHttpClient();
  const absEndpointUrl = `${API_HOST}/api/v1/runes/delete-multiple`;
  const response = await runesApi.post(absEndpointUrl, {
    runeIdsMultiple: multipleIDs,
  });

  return response;
}

export async function putRuneAsync(
  runeId: string | string[] | undefined,
  data: PutRuneDto,
) {
  if (!isAuthenticated) {
    return null;
  }

  const runesApi = buildHttpClient();

  const response = await runesApi.put(
    `${API_HOST}/api/v1/runes/${runeId}`,
    data,
  );

  return response;
}

export async function postRuneAsync(data: PostRuneDto) {
  if (!isAuthenticated) {
    return null;
  }

  const runesApi = buildHttpClient();

  const response = await runesApi.post(`${API_HOST}/api/v1/runes`, data);

  return response;
}

export async function loadSingleRuneAsync(
  runeId: string | string[] | undefined,
) {
  const response = await axios.get(`${API_HOST}/api/v1/runes/${runeId}`);

  return response;
}

export async function loadRuneListAsync() {
  const response = await axios.get(`${API_HOST}/api/v1/runes`);
  return response;
}
