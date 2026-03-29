import type {SimpsonModel} from "../../models/SimpsonModel.ts";
import type {ReactNode} from "react";

interface CharacterComponentProps {
    item: SimpsonModel;
    children: ReactNode
}

export const CharacterComponent = ({item, children}: CharacterComponentProps) => {
    return <div className="character">
            <h3>{item.name} {item.surname}</h3>
        <p>{children}</p>
    </div>
}