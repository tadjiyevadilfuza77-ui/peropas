export const Header = () => {
  return (
    <div className="container">
      <header className="flex justify-between items-center pt-12">
        <div>
          <h1 className="text-[62px] font-extrabold w-[596px]">Dive into Delights Of Delectable <span className="text-[#39DB4A]">  Food</span></h1>
          <p className="text-[26px] mt-[59px] mb-[71px] text-[#4A4A4A] font-medium w-[622px]">Where Each Plate Weaves a Story of Culinary Mastery and Passionate Craftsmanship</p>
          <div className="flex gap-[35px] items-center">
            <button className="bg-[#39DB4A] rounded-[40px] text-white text-[20px] font-medium py-4.5 px-8">Order Now</button>
            <p className="text-[26px] text-[#4A4A4A] font-semibold">Watch Video</p>
          </div>
        </div>
        <div>
          <img src="/hero.png" alt="" />
        </div>
      </header>
    </div>
  )
}
