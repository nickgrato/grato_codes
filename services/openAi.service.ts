import axios, { AxiosResponse } from 'axios'
import { API_URL } from 'const/Api'
const URL = API_URL
import { MessageT } from 'types'

const PROTOCOLS = {
  headers: {
    'content-type': 'application/json',
  },
}

export const getResponse = async (messages: MessageT[]): Promise<MessageT> => {
  const data = await axios
    .post(`${URL}/chat`, { messages: messages }, { ...PROTOCOLS })
    .then(({ data }: AxiosResponse) => data.response)

  return data
}
