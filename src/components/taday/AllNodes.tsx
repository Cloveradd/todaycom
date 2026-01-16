import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { ChevronDown } from "lucide-react"
import { Checkbox } from "../ui/checkbox"
import { fakerZH_CN as faker } from '@faker-js/faker';
import { useEffect, useState } from "react"
import InfoIcon from "./InfoIcon"


export function AllNodes() {
    const [authorList, setauthorList] = useState<any[]>([])
    const [allCheck, setAllCheck] = useState<boolean>(false)

    useEffect(() => {
        updateData(false)
    }, [])

    const updateData = (state: boolean) => {
        let __arrList = []
        for (let i = 0; i < 20; i++) {
            __arrList.push({
                cname: faker.music.songName(),
                id: i + 1,
                check: state
            })
        }
        setauthorList(__arrList)
    }

    const handleItemClick = (row: any) => {
        const __arrlist = authorList.map(item => item.id === row.id ? { ...item, check: !item.check } : item)
        setauthorList(__arrlist)
    }

    const handleAllCheckClick = () => {
        setAllCheck(!allCheck)
        updateData(false)
    }

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="yellow" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles-icon lucide-sparkles"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /><path d="M20 2v4" /><path d="M22 4h-4" /><circle cx="4" cy="20" r="2" /></svg>
                    全部节点
                    <ChevronDown />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-60">
                <div className="flex flex-col h-40 overflow-y-auto p-2">
                    {
                        authorList.map((row: any) => (
                            <div className="flex items-center pt-2 pb-2 cursor-pointer"
                                onClick={() => handleItemClick(row)}
                            >
                                <Checkbox checked={row.check} />
                                <Label className="ml-2" htmlFor="terms">{row.cname}</Label>
                            </div>
                        ))
                    }
                </div>
                <div className="h-10 flex flex-row items-center bg-taday-vip pl-2 mt-2">
                    <InfoIcon stroke="#e99727" />
                    <div className="flex flex-row items-center ml-2 text-sm">
                        <span className="text-blue-600 cursor-pointer">开通会员</span>
                        <span className="ml-2">后可使用</span>
                    </div>
                </div>
                <div className="h-10 flex flex-row pl-2 justify-between items-center pr-2 border-t border-solid border-color">
                    <div className="flex flex-row items-center pt-2 pb-2 cursor-pointer" onClick={handleAllCheckClick}>
                        <Checkbox checked={allCheck} />
                        <Label className="ml-2" htmlFor="terms">取消全选</Label>
                    </div>
                    <Button variant="ghost" size="sm" disabled>
                        确定
                    </Button>
                </div>
                <div className="h-10 flex flex-row justify-center items-center pl-2 border-t border-solid border-color">
                    <Button variant="ghost" size="sm" disabled>
                        应用上次方案
                    </Button>
                </div>
            </PopoverContent>
        </Popover>
    )
}
