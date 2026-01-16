export const Testimonials = () => {
    return (
        <div className="container">
            <div className="flex justify-between items-center">
                <div>
                    <img className="w-[470px]" src="/shefpowar.png" alt="" />
                </div>
                <div>
                    <h3 className="text-[#FF6868] font-bold text-[20px] uppercase mb-[53px]">Testimonials</h3>
                    <h1 className="font-bold text-[60px] w-[635px] mb-[30px]">What Our Customers Say About Us</h1>
                    <p className="text-[#555555] font-medium text-[23px] w-[655px] mb-[67px]">“I had the pleasure of dining at Foodi last night, and I'm still raving about the experience! The attention to detail in presentation and service was impeccable”</p>
                    <div className="flex gap-11 items-center">
                        <img src="/user.svg" alt="" className="w-[80px] h-[80px]"/>
                        <div>
                            <h3 className="font-medium text-[19px]">Customer Feedback</h3>
                            <p className="text-[#807E7E] flex gap-[17px]"><span className="text-[#454545] font-semibold flex gap-[15px]"><img src="/star.png" alt="" /> 4.9</span> (18.6k Reviews)</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
