import type {ICoursesArray} from "../../models/ICoursesArray.ts";
import type {FC} from "react";
import './CourseComponent.css'
interface Props {
    course: ICoursesArray;
}

export const CourseComponent: FC<Props> = ({course}) => {
    return (
        <div className="course-card">
            <h3>{course.title}</h3>
            <p> Кількість годин курсу: {course.hourDuration}</p>
            <p> Тривалість курсу(місяці) {course.monthDuration}</p>
            <p>Модулі:</p>
            <ul>{course.modules.map((module, index)=>(
                <li key={index}>{module}</li>
            ))}</ul>
        </div>
    )
}