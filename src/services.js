import axios from "axios";

const instance = axios.create({
	baseURL: "https://rickandmortyapi.com/api"
})

export const mainApi = {
	getAllCharacter() {
		return instance.get("/character")
	}
}