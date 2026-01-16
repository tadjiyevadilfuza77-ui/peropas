export const Footer = () => {
    return (
        <div className="pt-[100px] md:pt-[200px] lg:pt-[311px] pb-[30px] md:pb-[50px]">
            <div className="container px-4">
                <div className="flex flex-col md:flex-row md:justify-between gap-8 md:gap-6 lg:gap-0 mb-[50px] md:mb-[73px]">
                    <div className="w-full md:w-auto">
                        <div className="flex items-center gap-2 mb-[24px] md:mb-[34px]">
                            <img src="/logo.svg" alt="" />
                        </div>
                        <p className="text-[#555555] w-full md:w-[280px] mb-[28px] md:mb-[38px] text-[16px] md:text-base">Savor the artistry where every dish is a culinary masterpiece</p>
                        <div className="flex gap-3 md:gap-4">
                            <div className="w-[40px] h-[40px] bg-[#39DB4A] rounded-full flex items-center justify-center cursor-pointer">
                                <img src="/facebook_.svg" alt="" className="w-5 h-5" />
                            </div>
                            <div className="w-[40px] h-[40px] border border-gray-300 rounded-full flex items-center justify-center cursor-pointer">
                                <img src="/instagram.svg" alt="" className="w-5 h-5" />
                            </div>
                            <div className="w-[40px] h-[40px] border border-gray-300 rounded-full flex items-center justify-center cursor-pointer">
                                <img src="/twitter.svg" alt="" className="w-5 h-5" />
                            </div>
                            <div className="w-[40px] h-[40px] border border-gray-300 rounded-full flex items-center justify-center cursor-pointer">
                                <img src="/youtube.svg" alt="" className="w-5 h-5" />
                            </div>
                        </div>
                    </div>
                    <div className="w-full md:w-auto">
                        <h3 className="font-bold text-[18px] md:text-[20px] mb-[20px] md:mb-[30px]">Useful links</h3>
                        <ul className="space-y-2 md:space-y-3 text-[#555555] text-[15px] md:text-base">
                            <li className="cursor-pointer hover:text-[#39DB4A]">About us</li>
                            <li className="cursor-pointer hover:text-[#39DB4A]">Events</li>
                            <li className="cursor-pointer hover:text-[#39DB4A]">Blogs</li>
                            <li className="cursor-pointer hover:text-[#39DB4A]">FAQ</li>
                        </ul>
                    </div>
                    <div className="w-full md:w-auto">
                        <h3 className="font-bold text-[18px] md:text-[20px] mb-[20px] md:mb-[30px]">Main Menu</h3>
                        <ul className="space-y-2 md:space-y-3 text-[#555555] text-[15px] md:text-base">
                            <li className="cursor-pointer hover:text-[#39DB4A]">Home</li>
                            <li className="cursor-pointer hover:text-[#39DB4A]">Offers</li>
                            <li className="cursor-pointer hover:text-[#39DB4A]">Menus</li>
                            <li className="cursor-pointer hover:text-[#39DB4A]">Reservation</li>
                        </ul>
                    </div>
                    <div className="w-full md:w-auto">
                        <h3 className="font-bold text-[18px] md:text-[20px] mb-[20px] md:mb-[30px]">Contact Us</h3>
                        <ul className="space-y-2 md:space-y-3 text-[#555555] text-[15px] md:text-base">
                            <li>example@email.com</li>
                            <li>+64 958 248 966</li>
                            <li>Social media</li>
                        </ul>
                    </div>
                </div>
                <div className="text-center text-[#555555] pt-[20px] md:pt-[30px] border-t border-gray-200 text-[14px] md:text-base">
                    <p>Copyright © 2023 Dscode | All rights reserved</p>
                </div>
            </div>
        </div>
    )
}
