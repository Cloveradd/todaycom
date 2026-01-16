import { useEffect, useState } from "react"
import { Button } from '../ui/button'
import { EvCharger } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { NewsList } from "./NewsList"
import InfoIcon from "./InfoIcon"
import IconRefresh from "./IconRefresh"
import { SoaringList } from './SoaringList';
import { faker } from "@faker-js/faker"

const Content = () => {
    const [foodList, setFoodList] = useState<any[]>([])


    useEffect(() => {
        updateData(false)
    }, [])

    const updateData = (state: boolean) => {
        let __arrList = []
        for (let i = 0; i < 10; i++) {
            __arrList.push({
                cname: faker.food.adjective(),
                id: i + 1,
                check: state
            })
        }
        setFoodList(__arrList)
    }

    return (
        <div className="bg-taday-content w-full h-full flex flex-row justify-center pt-4">
            <div className="w-3xl flex flex-col mr-4">
                <div className="w-3xl bg-taday-card h-32 p-4 flex flex-wrap">
                    {
                        foodList.map((row: any) => (
                            <div className="flex items-center pt-2 pb-2 cursor-pointer ml-2">
                                <Button variant="outline" size="sm">
                                    <EvCharger /> {row.cname}
                                </Button>
                            </div>
                        ))
                    }
                </div>

                <div className="w-3xl bg-taday-card mt-4 p-4">

                    <Tabs defaultValue="account">
                        <TabsList>
                            <TabsTrigger value="account">日榜</TabsTrigger>
                            <TabsTrigger value="account1">周榜</TabsTrigger>
                            <TabsTrigger value="password">月榜</TabsTrigger>
                        </TabsList>
                        <TabsContent value="account">
                            <NewsList />
                        </TabsContent>
                        <TabsContent value="account1">周榜</TabsContent>
                        <TabsContent value="password">月榜</TabsContent>
                    </Tabs>
                </div>
            </div>
            <div className="w-2xs flex flex-col">
                <div className="w-2xs bg-taday-card p-4" >
                    <div className="w-full text-lg text-center">广告无法正常显示</div>
                    <div className="w-full text-base mt-4">
                        这里的广告不会铺满屏幕、没有夸张的色彩、不会追踪您的隐私
                    </div>
                    <div className="w-full text-base mt-4 text-neutral-500">
                        您可以通过以下任一操作关闭此提醒
                    </div>
                    <div className="w-full text-base  text-neutral-500">
                        1. 将本站  <Button className="text-blue-900" variant="link">加入广告屏蔽白名单</Button>
                    </div>
                    <div className="w-full text-base text-neutral-500">
                        2. 会员可去除广告  <Button className="text-blue-900" variant="link">成为会员</Button>
                    </div>
                    <div className="w-full text-base text-neutral-500">
                        3. 拒绝以上两条 <Button className="text-blue-900" variant="link">本周不再提示</Button>
                    </div>
                </div>

                <div className="w-2xs bg-taday-card mt-4 flex flex-col" >
                    <div className="p-4 w-full flex flex-row justify-between border-b-2">
                        <div className="flex flex-row items-center">
                            <span className="text-sm mr-1 font-semibold">全站飙升榜</span>
                            <span className="text-neutral-500 cursor-pointer">
                                <InfoIcon />
                            </span>
                        </div>
                        <div className="flex flex-row items-center text-neutral-500 cursor-pointer">
                            <IconRefresh />
                            <span className="text-xs ml-1">换一换</span>
                        </div>
                    </div>
                    <SoaringList />
                </div>
            </div>
        </div>
    )
}

export default Content