import {useSearchParams} from "react-router-dom";

export const Pagination = () => {
    const [searchParams, setSearchParams] = useSearchParams({page: '1'});
    return(
        <>
            <button onClick={()=>{
                let currentPage = Number(searchParams.get('page') || '1');
                setSearchParams({page: (--currentPage).toString()})
            }}>Prev</button>
            <button onClick={()=>{
                let currentPage = Number(searchParams.get('page') || '1');
                setSearchParams({page: (++currentPage).toString()})
            }}>Next</button>
        </>
    )
}