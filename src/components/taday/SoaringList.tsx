import * as React from "react"

import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemGroup,
    ItemMedia,
    ItemSeparator,
} from "@/components/ui/item"
import { Badge } from "@/components/ui/badge"

const people = [
    {
        username: "迟到了 16 年，利比亚商人收到 2010 年订购的一批诺基亚手机",
        content: '国务院国资委披露 80 多家央企负责人 2024 年度薪酬信息，如何看待这一信息？'
    },
    {
        username: "小米潘九堂：小米如果未来做增程一定会借鉴理想，但绝不会一边学一边不承认甚至暗黑",
        content: '伊朗宣布暂时关闭领空，美国一航母打击群正被调往中东地区，意味着什么？目前伊朗局势如何？'
    },
    {
        username: "我国祝融号新发现让寻找火星生命再添希望，明显水体活动历史向后推延数亿年",
        content: '美国将暂停办理俄罗斯等 75 个国家的所有签证，将带来哪些影响？'
    },
    {
        username: "我国祝融号新发现让寻找火星生命再添希望，明显水体活动历史向后推延数亿年",
        content: '周杰伦澳网一球制胜表演赛首秀，被对手一记 ACE 球直接秒杀，如何评价他此轮表现？'
    },
    {
        username: "我国祝融号新发现让寻找火星生命再添希望，明显水体活动历史向后推延数亿年",
        content: '「棋圣」聂卫平去世，你对他有哪些记忆？他对我国围棋界做出过哪些贡献？'
    },
]

export function SoaringList() {
    return (
        <div className="flex w-full flex-col gap-6">
            <ItemGroup>
                {people.map((person, index) => (
                    <React.Fragment key={person.username}>
                        <Item>
                            <ItemMedia>
                                <span className={index < 4 ? 'text-amber-600' : ''}>
                                    {index + 1}
                                </span>
                            </ItemMedia>
                            <ItemContent className="gap-2">
                                {/* <ItemTitle>{person.username}</ItemTitle> */}
                                <ItemDescription>{person.content}</ItemDescription>
                                {/* <ItemDescription>
                                    <div className="flex flex-row items-center">
                                        <ClockIcon />
                                        <span className="text-xs ml-2 mr-1">昨天</span>
                                        <span className="text-xs">10:10</span>
                                    </div>
                                </ItemDescription> */}
                            </ItemContent>
                            <ItemActions>
                                <Badge variant="secondary">知乎</Badge>
                            </ItemActions>
                        </Item>
                        {index !== people.length - 1 && <ItemSeparator />}
                    </React.Fragment>
                ))}
            </ItemGroup>
        </div>
    )
}
