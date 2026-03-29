import {coursesAndDurationArray} from "../../arrays.ts";
import type {CourseModel} from "../../models/CourseModel.ts";
import {CourseComponent} from "../../components/course-component/CourseComponent.tsx"
import "./CoursesComponent.css"

export const CoursesComponent = () => {
    return (
        <div>
            {
                coursesAndDurationArray.map((course: CourseModel, index: number) => {
                    return <CourseComponent key={index} course={course}/>
                })
            }
        </div>
    );
};

export default CoursesComponent;