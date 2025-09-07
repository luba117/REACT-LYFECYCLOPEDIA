import axios from "axios";

const  getRamdomUser = async () => {
  const response = await axios.get("https://randomuser.me/api/?results=1");
  return response.data.results[0];
}

export { getRamdomUser };