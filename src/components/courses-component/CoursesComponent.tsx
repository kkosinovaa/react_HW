import type {ICoursesArray} from "../../models/ICoursesArray.ts";
import {coursesArray} from "../../arrays.ts";
import {CourseComponent} from "../course-component/CourseComponent.tsx";

export const CoursesComponent = () => {
    return(
        <div>
            {
                coursesArray.map((course:ICoursesArray, index:number)=>(
                    <CourseComponent key={index} course={course}/>
                ))
            }
        </div>
    )
}
export default CoursesComponent;