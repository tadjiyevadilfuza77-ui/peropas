import { CategoriesCard } from "./CategoriesCard"


export const Categories = () => {
    return (
        <div className="container">
            <h3 className="text-[#FF6868] text-[20px] font-bold uppercase text-center pt-[260px]">Customer Favorites</h3>
            <h2 className="font-bold text-[60px] uppercase text-center pb-[78px]">Popular Categories</h2>

            <div className="flex items-center justify-between">
                <CategoriesCard image={"/burger.svg"} fullName="Main Dish" workName="(86 dishes)" />
                <CategoriesCard image={"/shourma.svg"} fullName="Break Fast" workName="(12 break fast)" />
                <CategoriesCard image={"/aiscrean.svg"} fullName="Dessert" workName="(48 dessert)" />
                <CategoriesCard image={"/sok.svg"} fullName="Browse All" workName="(255 Items)" />
            </div>
        </div>
    )
}
