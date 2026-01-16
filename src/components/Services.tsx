import { ServicesCard } from "./ServicesCard"

export const Services = () => {
  return (
    <div className="pt-[293px]">
      <div className="container">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-[#FF6868] font-bold text-[16px] mb-[53px] uppercase">Our Story & Services</h3>
            <h1 className="text-[60px] font-bold mb-[50px] w-[729px]">Our Culinary Journey And Services</h1>
            <p className="w-[652px] text-[#555555] font-medium text-[19px] mb-[53px]">Rooted in passion, we curate unforgettable dining experiences and offer exceptional services, blending culinary artistry with warm hospitality.</p>
            <button className="py-5.5 bg-[#39DB4A] text-white font-semibold px-[60px] rounded-[40px]">Explore</button>
          </div>
          <div className="flex gap-[36px]">
            <div>
              <ServicesCard image={"/salad-logo.svg"} title={"Catering"} description={"Delight your guests with our flavors and  presentationt"} />
              <ServicesCard image={"/clock.svg"} title={"Fast delivery"} description={"Delight your guests with our flavors and  presentationt"} />
            </div>
            <div>
              <ServicesCard image={"/korzina.svg"} title={"Online Ordering"} description={"Delight your guests with our flavors and  presentationt"} />
              <ServicesCard image={"/podarok.svg"} title={"Gift Cards"} description={"Delight your guests with our flavors and  presentationt"} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
