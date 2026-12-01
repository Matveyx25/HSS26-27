import React from "react";
import s from "./style.module.scss";
import classNames from "classnames";

export const Paginator = ({ pages, currentPage, onChange }) => {

	const onPrev = () => {
		if(currentPage > 1){
			onChange(currentPage - 1)
		}
	}

	const onNext = () => {
		if(currentPage < pages){
			onChange(currentPage + 1)
		}
	}

	// (1) 2 3 .... 42
	// 1 ... (5) 6 7 .... 42
	// 1 ... (40) 41 42
	// (1-3) (4-39) (40-42)
	// 

  return (
    <div className={s.wrapper}>
      <button className={classNames(s.arrowButton)} onClick={onPrev} disabled={currentPage <= 1}>PREV</button>
      {new Array(pages).fill("0").map((el, index) => {
				const page = index + 1
				
				const isFirstPart = page <= 3
				const isSecondPart = page >= 4 && page <= pages - 3
				const isLastPart = page >= pages - 3

				const isFirstCase = currentPage <= 3
				const isSecondCase = currentPage >= 4 && currentPage <= pages - 3
				const isLastCase = currentPage >= pages - 3

				if(isFirstCase){
					if(isFirstPart){
						<PageButton {...{page, currentPage, onChange}}/>
					}else if(isSecondPart){
						return null
					}else if(page === pages) {
						<PageButton {...{page, currentPage, onChange}}/>
					}else{
						return null
					}
				} else if(isSecondCase){
					if(page <= 1){
						<PageButton {...{page, currentPage, onChange}}/>
					}else if(isSecondPart){
						if(page === currentPage - 1 || page === currentPage || page === currentPage + 1 ){
							return <PageButton {...{page, currentPage, onChange}}/>
						}
					}else if(page === pages) {
						<PageButton {...{page, currentPage, onChange}}/>
					}else{
						return null
					}
				}else if(isLastCase){
					if(page <= 1){
						<PageButton {...{page, currentPage, onChange}}/>
					}else if(isSecondPart){
						return null
					}else if(isLastPart) {
						<PageButton {...{page, currentPage, onChange}}/>
					}else{
						return null
					}
				}else{
					return null
				}})}
      <button className={classNames(s.arrowButton)} onClick={onNext} disabled={currentPage >= pages}>NEXT</button>
    </div>
  );
};


const PageButton = ({page, currentPage, onChange}) => {
	return <button
			onClick={() => {
				onChange(page);
			}}
			className={classNames(
				s.pageButton,
				currentPage === page ? s.currentButton : "",
			)}
		>
			{page}
		</button>
}