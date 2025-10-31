import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { themes } from "../context/ThemeContext";
// import ThemeContextFinal from "./ThemeContext";
let Card = () => {
    // let data=useContext(ThemeContextFinal)
    const { data } = themes();



    let navigate = useNavigate();
    return (
        <>
            {
                data.map((items, index) => {
                    return (
                        <div className="border flex flex-col gap-3 p-2  cursor-pointer" id={index} onClick={
                            () => {
                                navigate(`/Card/${index}`)
                            }
                        }>
                            <figure className="h-60 w-40 ">
                                <img src={items.img} alt="" className="w-full h-auto" />
                            </figure>
                            <span className="font-bold text-lg"> {items.name}</span>
                            <span className="font-bold text-[14px] text-gray-500"> Price = {items.price} RS</span>
                        </div>

                    )
                })
            }

        </>



    )



}
export default Card