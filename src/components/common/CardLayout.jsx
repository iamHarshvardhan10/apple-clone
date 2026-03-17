

const CardLayout = ({ title, text, btn1Text, btn2Text, img, className, textColor }) => {
    return (
        <div className={`relative ${className} mt-10`}>
            <div className="absolute top-30 left-[50%] transform translate-[-50%] z-10">
                <div className="text-center">
                    <h1 className={`text-[48px] ${textColor} font-semibold`}>{title}</h1>
                </div>
                <div className="text-center">
                    <p className={`text-[22px] ${textColor} font-normal mb-12`}>{text}</p>
                </div>
                <div className="flex items-center justify-center gap-5">
                    <button className="cardLayoutBtn px-5 py-5 text-white bg-[#0077ED]">{btn1Text}</button>
                    <button className="cardLayoutBtn border-[#0077ED] text-[#0077ED] hover:bg-[#0077ED] hover:text-white">{btn2Text}</button>
                </div>
            </div>
            <div className="relative">
                <img src={img} alt="" className="h-[75vh] w-full object-cover" />
            </div>
        </div>
    )
}


export default CardLayout;