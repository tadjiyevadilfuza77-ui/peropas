import { MenuCard } from "./MenuCard";

export const Menu = () => {
  return (
    <div className="container">
      <div className="flex items-center justify-between mb-[63px]">
        <h1 className="font-bold text-[60px] w-[580px] ">Standout Dishes From Our Menu</h1>
        <img src="/arrow.svg" alt="" />
      </div>

      <div className="flex justify-between items-center mb-[221px]">
        <MenuCard
          image="/salad.png"
          title="Fattoush salad"
          description="Description of the item"
          price="24.00"
          rating={4.9}
        />
        <MenuCard
          image="/salad2.png"
          title="Vegetable salad"
          description="Description of the item"
          price="26.00"
          rating={4.9}
        />
        <MenuCard
          image="/salad3.png"
          title="Egg vegi salad"
          description="Description of the item"
          price="23.00"
          rating={4.5}
        />
      </div>
    </div>
  )
}

