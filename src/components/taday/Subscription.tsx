import { ArrowUpRightIcon, Ban } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty"
import { DialogDemo } from './Login'

export function Subscription() {
    return (
        <Empty>
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <Ban />
                </EmptyMedia>
                <EmptyTitle>没有订阅内容</EmptyTitle>
                <EmptyDescription>
                    你可以订阅你喜欢的内容，请登录以后再进行订阅。
                </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
                <div className="flex gap-2">
                    <DialogDemo />
                    <Button variant="outline" disabled>导入订阅内容</Button>
                </div>
            </EmptyContent>
            <Button
                variant="link"
                asChild
                className="text-muted-foreground"
                size="sm"
            >
                <a href="#">
                    Learn More <ArrowUpRightIcon />
                </a>
            </Button>
        </Empty>
    )
}
