import { useState, useEffect } from "react";



let Cart = () => {

    const [data, setData] = useState([]);
    useEffect(() => {
        const storedData = JSON.parse(localStorage.getItem("cardinfo")) || [];
        setData(storedData);
    }, []);

    let clear = (index) => {

        const updatedData = [...data]
        updatedData.splice(index, 1)
        setData(updatedData)
        localStorage.setItem("cardinfo", JSON.stringify(updatedData))
    }
    console.log(data)

    return (
        <>
            <div className="flex gap-3 items-center justify-center flex-wrap">
                {

                    data.map((items, index) => {
                        return (
                            <div className="flex flex-col gap-5 justify-center items-center">
                                <figure className="h-40 w-40">
                                    <img src={items.img} alt="" className="h-auto w-full" />
                                </figure>
                                <h2 className="text-3xl font-bold ">{items.name}</h2>
                                <p className="text-[16px] text-gray-500">{items.price}</p>
                                <button className="bg-amber-400 text-2xl font-bold py-2 px-6 cursor-pointer" onClick={
                                    () => {
                                        clear(index)
                                    }
                                }>
                                    DELETE
                                </button>


                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}
export default Cart;

