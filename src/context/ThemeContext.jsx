// import { createContext } from "react";

// let ThemeContext=(props)=>{
//     let ThemeContextFinal=createContext();
//     return(
//         <ThemeContextFinal.Provider value={Info}>
//             {props.children}
//         </ThemeContextFinal.Provider>

//     )
// }
// export default ThemeContext;

import { useContext, createContext, useState } from "react";
import Info from "../componenets/cardsinfo";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {

    const [data, setData] = useState(Info)





    return (
        <ThemeContext.Provider value={{ data }}>
            {children}
        </ThemeContext.Provider>
    )
}

export const themes = () => useContext(ThemeContext)