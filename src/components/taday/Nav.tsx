import { useState } from "react"
import { Button } from '../ui/button'
import { ModeToggle } from "../mode-toggle"
import { Settings } from "lucide-react"
import { DialogDemo } from "./Login"

const Nav = (props: any) => {

    const { onClick } = props;

    const tabList = [
        { id: 1, label: '订阅' },
        { id: 2, label: '综合' },
        { id: 3, label: '科技' },
        { id: 4, label: '娱乐' },
        { id: 5, label: '开发' },
    ]

    const [currentId, setCurrentId] = useState<number>(1)
    const handleDivClick = (row: any) => {
        setCurrentId(row.id)
        onClick(row)
    }



    return (
        <div className="w-full flex flex-row justify-center shadow-sm">
            <div className="w-4/5 h-14 flex flex-row justify-between">

                <div className=" flex flex-row">
                    <div className="text-2xl h-full flex items-center mr-9">Rebang.Today</div>

                    <div className="h-full flex items-center">
                        {
                            tabList.map((row: any, index: number) => {
                                return (
                                    <div key={index} className="text-lg mr-4 h-full flex items-center "
                                        style={{
                                            borderBottom: (row.id === currentId) ? '4px solid var(--sidebar-primary)' : '4px solid transparent'
                                        }}
                                        onClick={() => handleDivClick(row)}
                                    >
                                        <Button variant="ghost">{row.label}</Button>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>


                <div className="flex flex-row justify-end items-center pr-4">
                    <ModeToggle />

                    <Button variant="outline" size="icon" className="rounded-full ml-4 mr-4">
                        <Settings />
                    </Button>

                    <DialogDemo />
                    {/* <Button>登录</Button> */}
                </div>
            </div>
        </div>
    )
}

export default Nav