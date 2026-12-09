import axios, { AxiosResponse } from 'axios'
import { API_URL } from 'const/Api'
import { UserT, ObsidianT } from 'types'
import { getCookie } from 'cookies-next'
export enum cookiesE {
  GRATO_TOKEN = '_grato_token',
}
const URL = API_URL
// Read the token per request so it's never stale (e.g. captured before login or during SSR)
const getProtocols = () => ({
  headers: {
    'content-type': 'application/json',
    authorization: `Bearer ${getCookie(cookiesE.GRATO_TOKEN)}`,
  },
})

export const getUser = async () => {
  const data = await axios
    .get(`${URL}/user`, getProtocols())
    .then(({ data }: AxiosResponse) => data)
  console.log('data', data)
  return data.user as UserT
}

export const getObsidianData = async (): Promise<ObsidianT | undefined> => {
  try {
    const { data }: AxiosResponse = await axios.get(
      `${URL}/obsidian`,
      getProtocols(),
    )
    return data?.obsidian as ObsidianT | undefined
  } catch (error) {
    console.error('Failed to fetch obsidian data', error)
    return undefined
  }
}

export const updateObsidianData = async (body: ObsidianT) => {
  const data = await axios
    .put(`${URL}/obsidian`, body, getProtocols())
    .then(({ data }: AxiosResponse) => data)
  console.log('dataeee', data)
  return data.obsidian as ObsidianT
}
