import axios from "axios";

const instance = axios.create({
	baseURL: "https://rickandmortyapi.com/api"
})

export const mainApi = {
	getAllCharacter(page) {
		return instance.get("/character", {params: {page}})
	}
}