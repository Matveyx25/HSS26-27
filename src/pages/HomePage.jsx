import React, { useEffect, useState } from 'react'
import { mainApi } from '../services'
import { CharacterCard } from '../components/CharacterCard'

export const HomePage = () => {
	const [data, setData] = useState(null)

	useEffect(() => {
		mainApi.getAllCharacter().then((res) => {
			setData(res?.data);
		})
	}, [])

	return (
		<div>
			{data?.results?.map((el) => ( 
				<CharacterCard el={el}/>	
			))}
		</div>
	)
}