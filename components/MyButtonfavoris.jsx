import FontAwesome from "@react-native-vector-icons/fontawesome";
import { useEffect, useState } from "react";
import { View,Text, TouchableOpacity } from "react-native";

import { getLocalStorage, setLocalStorage } from "../services/stockagelocal";
import { appartenanceFavoris } from "../services/function";

export function MyButtonFavoris({crypto ,isValue}){
    const [ischecked,setischecked]  = useState(isValue);

    

 useEffect(() => {
        setischecked(isValue);
    }, [isValue]);

    



    async function ajouterFavoris(){
        
        const favoris = await getLocalStorage("favoris");
        
        if(!favoris){
            await setLocalStorage("favoris",[crypto]);
            setischecked(true);
        }
        else {
            const isPresent = await appartenanceFavoris(crypto);
            if(isPresent){
           
            setischecked(true);

            }else {
                await setLocalStorage("favoris",[...favoris,crypto])
                setischecked(true);

            }
            
        }
        
        

        

    }
    return (
        <TouchableOpacity onPress={ajouterFavoris} style={{
            backgroundColor:(ischecked)?"green":"purple",
            height:40,
            width:40,
            justifyContent:"center",
            alignItems:"center",
            borderRadius : 60
            }}>
            <FontAwesome name={(ischecked)?"check":"plus"}  size={20} />
        </TouchableOpacity>

    );

}