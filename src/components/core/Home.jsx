// import Banners from "../common/Banners";
import CardLayout from "../common/CardLayout";
import banner1 from '../../assets/banner1.jpg'
import banner2 from '../../assets/banner2.jpg'
import banner3 from '../../assets/banner3.jpg'
import banner4 from '../../assets/banner4.jpg'
import banner5 from '../../assets/banner5.jpg'
import banner6 from '../../assets/banner6.jpg'
import banner7 from '../../assets/banner7.jpg'
import banner8 from '../../assets/banner8.jpg'
import { Link } from "react-router-dom";


export const homeBannersInfo = [
    {
        id: 1,
        title: 'MacBook Air',
        text: 'Now supercharged by M5.',
        img: banner4
    },
    {
        id: 2,
        title: 'iPad air',
        text: 'Now supercharged by M5.',
        img: banner5
    },
    {
        id: 3,
        title: 'Studio Display XDR',
        text: 'Pixel Sharpener',
        img: banner6
    },
    {
        id: 4,
        title: 'Studio Display',
        text: 'A Sight to be bold.',
        img: banner7
    },
    {
        id: 5,
        title: 'Trade In',
        text: 'Upgrade and save It is that easy.',
        img: banner8
    },
    {
        id: 6,
        title: 'Mac Neo',
        text: 'Amazing Mac. Surprising price.',
        img: banner1
    },
]

const Home = () => {

    return (
        <>
            <div className="text-center ">
                <p className="py-5">Get up to 6 months of No Cost EMI* plus up to ₹10000 instant cashback‡ on selected products with eligible cards. <Link to={'/shop'}>Shop</Link></p>
            </div>
            {/* <Banners /> */}
            <CardLayout title={'MacBook Neo'} text={'Amazing Mac. Surprising price.'} btn1Text={'Learn More'} btn2Text={'Buy'} className={'bg-[#f5f5f7]'} img={banner1} textColor={'#fff'} />
            <CardLayout title={'iPhone 17e'} text={'Featured Stack. Value Packed.'} btn1Text={'Learn More'} btn2Text={'Buy'} className={'bg-[#f5f5f7]'} img={banner2} textColor={'#fff'} />
            <CardLayout title={'MacBook Pro'} text={'Now with M5, M5 Pro and M5 Max.'} btn1Text={'Learn More'} btn2Text={'Buy'} className={'bg-[#000000] text-white'} img={banner3} textColor={'#000'} />

            <div className="grid grid-cols-2 gap-3">
                {
                    homeBannersInfo.map((item) => {
                        return (
                            <CardLayout title={item.title} text={item.text} btn1Text={'Learn More'} btn2Text={'Buy'} className={'text-nowrap'} img={item.img} textColor={`${item.id == 3 ? 'text-[#fff]' : 'text-[#000]'}`} />
                        )
                    })
                }
            </div>
        </>
    )
}

export default Home;