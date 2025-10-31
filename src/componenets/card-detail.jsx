import { useParams } from "react-router-dom";
import { themes } from "../context/ThemeContext";



let CardPage = () => {
    const { id } = useParams();
    const { data } = themes()
    
    let addCart = () => {
        
        let oldData = JSON.parse(localStorage.getItem("cardinfo")) || [];
        oldData.push(data[id])
        localStorage.setItem("cardinfo", JSON.stringify(oldData))

    }

    return (
        <>

            <div className="flex flex-col gap-5 items-center justify-center mt-4 ">
                <figure className="h-60 w-60">
                    <img src={data[id].img} alt="" className="h-auto w-100" />
                </figure>
                <h2 className="text-3xl font-bold ">
                    {data[id].name}
                </h2>
                <p className="text-base text-gray-500">
                    Price={data[id].price}

                </p>
                <button className="text-2xl bg-amber-400 rounded-3xl py-3 px-7 cursor-pointer" onClick={
                    addCart
                }>
                    Add To Cart

                </button>

            </div>
        </>
    )
}
export default CardPage;