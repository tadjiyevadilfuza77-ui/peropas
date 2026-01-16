import { Avatar, AvatarImage } from "@/components/ui/avatar"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"


interface Props {
    image: string,
    fullName: string,
    workName: string,
}

export const CategoriesCard = ({
    workName,
    fullName,
    image,
}: Props) => {
    return (
        <div>
            <div className="mb-[208px]">
                <Card className="text-center w-[300px]">
                    <CardHeader>
                        <CardTitle className="bg-[#C1F1C6] p-5 w-[153px] m-auto rounded-full">
                            <Avatar className="w-full h-full">
                                <AvatarImage src={image} />
                            </Avatar>
                        </CardTitle>
                        <CardDescription className="text-black font-semibold text-[30px]">{fullName}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p>{workName}</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
