import { setLoading, setHomeBanners, setError } from "../../redux/slice/homeSlice";
import { useEffect, useReducer, useState } from "react";
import { useDispatch, useSelector } from "react-redux";


const Banners = () => {
    const dispatch = useDispatch();
    const { banners, loading, error } = useSelector((state) => state.home)
    console.log("REDUX BANNERS", banners)

    useEffect(() => {
        const loadBanners = async () => {
            try {
                dispatch(setLoading());

                const res = await fetch("/api/home/get-banners");

                if (!res.ok) {
                    throw new Error("Failed to load banners");
                }

                const data = await res.json();
                console.log("API DATA:", data);

                dispatch(setHomeBanners(data.banners));
            } catch (err) {
                console.log("ERROR:", err);
                dispatch(setError(err.message));
            }
        };

        loadBanners();
    }, [dispatch]);
    return (
        <div className="mx-2 homeBanners ">
            {
                banners.map((item, index) => {
                    return (
                        <div className="h-[60vh] w-screen overflow-hidden" key={index}>
                            <img src={item.image} className="h-[80vh] w-screen object-cover" />
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Banners;