import React, { useEffect, useState } from 'react'
import { mainApi } from '../services'
import { CharacterCard } from '../components/CharacterCard'
import { useQuery } from '@tanstack/react-query'
import { Paginator } from '../components/Paginator'
import ResponsivePaginationComponent from 'react-responsive-pagination'
import 'react-responsive-pagination/themes/classic-light-dark.css';

export const HomePage = () => {
	const [page, setPage] = useState(1)

	const {data} = useQuery({
		queryFn: () => mainApi.getAllCharacter(page),
		select: res => res?.data,
		queryKey: ['characters', page]
	})
	

	return (
		<div className='page'>
			<div className="collumns">
				{data?.results?.map((el) => ( 
					<CharacterCard el={el}/>	
				))}
			</div>
			 <ResponsivePaginationComponent
					current={+data?.info?.next?.split('page=').pop() - 1}
					total={data?.info?.pages}
					onPageChange={setPage}
			 /> 
			{/* <Paginator pages={data?.info?.pages} currentPage={+data?.info?.next?.split('page=').pop() - 1} onChange={setPage}/> */}
		</div>
	)
}