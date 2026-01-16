import { useState } from "react"
import Content from "./taday/Content"
import Nav from "./taday/Nav"
import { Subscription } from './taday/Subscription'


//taday app
const TadayApp = () => {

    const [currentId, setCurrentId] = useState<number>(1)
    const handleNavClick = (row: any) => {
        setCurrentId(row.id)
    }

    return (
        <div className="w-full h-full flex flex-col">
            <Nav onClick={handleNavClick} />
            {(currentId === 1) ? <Subscription /> : null}
            {(currentId === 2) ? <Content /> : null}

        </div>
    )
}

export default TadayApp