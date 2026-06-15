import {UsersComponent} from "../components/UsersComponent.tsx";
import {Pagination} from "../pagination-component/Pagination.tsx";

export const UsersPage = () => {
    return (
        <>
            <Pagination/>
            <UsersComponent/>
        </>
    )
}