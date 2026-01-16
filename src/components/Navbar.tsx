export const Navbar = () => {
    return (
        <div className="container">
            <nav className="flex justify-between items-center pt-14">
                <img src="/logo.svg" alt="" />
                <ul className="flex gap-15">
                    <li><a className="text-[#39DB4A] text-5 font-medium" href="#">Home</a></li>
                    <li><a className="text-5 font-medium" href="#">Menu</a></li>
                    <li><a className="text-5 font-medium" href="#">Servises</a></li>
                    <li><a className="text-5 font-medium" href="#">Offers</a></li>
                </ul>
                <div className="flex gap-12">
                    <img src="/search.svg" alt="" />
                    <button className="bg-[#39DB4A] rounded-[40px] text-white text-[20px] font-medium py-4.5 px-8 flex gap-3.5"><img src="/phone.svg" alt="" /> Contact</button>
                </div>
            </nav>
        </div>
    )
}
