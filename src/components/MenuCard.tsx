import { Heart, Star } from "lucide-react";

interface MenuCardProps {
    image: string;
    title: string;
    description: string;
    price: string;
    rating: number;
}

export const MenuCard = ({
    image,
    title,
    description,
    rating
}: MenuCardProps) => {
    return (
        <div className="w-[390px] h-[400px] bg-white rounded-[30px] shadow-lg relative p-6 flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-[84px] h-[80px] bg-[#39DB4A] rounded-bl-[30px] rounded-tr-[30px] flex items-center justify-center cursor-pointer hover:bg-[#2dc03d] transition-colors">
                <Heart className="text-white w-6 h-6 fill-white" />
            </div>

            <div className="w-full h-[180px] flex items-center justify-center -mt-2">
                <img
                    src={image}
                    alt={title}
                    className="w-[180px] h-[180px] object-contain rounded-full shadow-md"
                />
            </div>

            <div className="flex flex-col gap-3 mt-2">
                <h3 className="font-bold text-[22px] leading-[120%] text-black">{title}</h3>
                <p className="font-medium text-[16px] leading-[26px] text-[#555555]">{description}</p>

                <div className="flex items-center justify-between mt-1">
                    <span className="font-bold text-[24px] leading-[30px] text-black">
                        <span className="text-[#FF6868]">$ <span className="text-black">24.00</span></span>
                    </span>
                    <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 text-[#FFE605] fill-[#FFE605]" />
                        <span className="font-bold text-[18px] leading-[26px] text-[#454545] opacity-80">{rating}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
