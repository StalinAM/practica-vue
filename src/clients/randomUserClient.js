import axios from 'axios'

const consumirAPI = async () => {
  const response = axios
    .get('https://randomuser.me/api/')
    .then((resp) => resp.data)

  console.log('go')

  console.log(response)

  return response
}

export async function consumirAPIFacade() {
  return await consumirAPI()
}
