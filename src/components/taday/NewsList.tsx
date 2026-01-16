import * as React from "react"

import {
    Item,
    ItemContent,
    ItemDescription,
    ItemGroup,
    ItemMedia,
    ItemSeparator,
    ItemTitle,
} from "@/components/ui/item"
import ClockIcon from "./ClockIcon"

const people = [
    {
        username: "迟到了 16 年，利比亚商人收到 2010 年订购的一批诺基亚手机",
        avatar: "https://github.com/shadcn.png",
        email: "shadcn@vercel.com",
        content: 'IT之家 1 月 13 日消息，利比亚长期动荡的局势，竟以这样一种离奇却又真切的方式展现出来：的黎波里一名手机经销商近日收到了一批诺基亚手机，这批货的原始下单时间竟是 2010 年。由于 2011 年内战爆发，国家基础设施全面瘫痪，这批手机在仓库里滞留了整整 16 年。'
    },
    {
        username: "小米潘九堂：小米如果未来做增程一定会借鉴理想，但绝不会一边学一边不承认甚至暗黑",
        avatar: "https://github.com/maxleiter.png",
        email: "maxleiter@vercel.com",
        content: 'IT之家 1 月 13 日消息，小米产业投资部合伙人潘九堂今日发文称，国内车企上一波做纯电大多对标特斯拉，但都不太成功。他表示，小米 SU7/YU7 大获专业人士赞誉 (很多国内外顶尖车企都拆解了) 和消费者欢迎后，25 年不少同行赶紧改产品路标甚至连命名都现改，正常商业行为。'
    },
    {
        username: "我国祝融号新发现让寻找火星生命再添希望，明显水体活动历史向后推延数亿年",
        avatar: "https://github.com/evilrabbit.png",
        email: "evilrabbit@vercel.com",
        content: '#祝融号为寻找火星生命再添希望#其最近扫描乌托邦平原南部时发现均匀整齐的沉积层，研究表明，这些地层形成于大约 7.5 亿年前，将火星上有明显水体活动的历史向后推延数亿年。（央视新闻）'
    },
]

export function NewsList() {
    return (
        <div className="flex w-full flex-col gap-6">
            <ItemGroup>
                {people.map((person, index) => (
                    <React.Fragment key={person.username}>
                        <Item>
                            <ItemMedia>
                                <img
                                    src={person.avatar}
                                    width={64}
                                    height={64}
                                    className="object-cover grayscale"
                                />
                            </ItemMedia>
                            <ItemContent className="gap-2">
                                <ItemTitle>{person.username}</ItemTitle>
                                <ItemDescription>{person.content}</ItemDescription>
                                <ItemDescription>
                                    <div className="flex flex-row items-center">
                                        <ClockIcon />
                                        <span className="text-xs ml-2 mr-1">昨天</span>
                                        <span className="text-xs">10:10</span>
                                    </div>
                                </ItemDescription>
                            </ItemContent>
                            {/* <ItemActions>
                                <Button variant="ghost" size="icon" className="rounded-full">
                                    <PlusIcon />
                                </Button>
                            </ItemActions> */}
                        </Item>
                        {index !== people.length - 1 && <ItemSeparator />}
                    </React.Fragment>
                ))}
            </ItemGroup>
        </div>
    )
}
