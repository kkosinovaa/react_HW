import "./CourseComponent.css"
import type {FC} from "react";
import type {CourseModel} from "../../models/CourseModel.ts";
interface CourseComponentProps {
    course: CourseModel
}
export const CourseComponent: FC<CourseComponentProps> = ({course}) => {
    return (
        <div className="course">
            <h3>{course.title}</h3>
            <p>{course.monthDuration} months</p>
        </div>
    );
}