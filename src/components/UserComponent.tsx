import {type FC, memo} from "react";

// Створюємо компонент, типізуємо його через FC (вказуємо, що він чекає пропс foo — функцію)
// і одразу обгортаємо в memo, щоб він не перемальовувався, якщо foo не змінилась
export const UserComponent: FC<{ foo: () => void, arr: number[] }> = memo(({arr}) =>{

    console.log("user"); // Фіксуємо рендер у консолі (виведеться лише раз, бо foo закешована через useCallback)
    console.log(arr);
    return (
        <div>
            user
        </div>
    );
})