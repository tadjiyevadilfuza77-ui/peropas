import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

interface Props {
    image: string,
    title: string,
    description: string,
}


export const ServicesCard = ({
    image,
    title,
    description,
}: Props) => {
    return (
        <div>
            <Card className="text-center w-[277px]">
                <CardHeader>
                    <CardTitle className="m-auto mb-[32px]"><img src={image} alt="" /></CardTitle>
                    <CardDescription className="text-[#5FE26C] font-bold text-[24px] mb-[17px]">{title}</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-[#5FE26C] text-[17px] w-[220px]">{description}</p>
                </CardContent>
            </Card>
        </div>
    )
}
