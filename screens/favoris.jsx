import { useCallback, useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { MyCardCrypto } from "../components/MyCardCrypto";
import { getLocalStorage } from "../services/stockagelocal";
import { Loading } from "./loading";
import { useFocusEffect } from "@react-navigation/native";


export function Favoris(){
    const [favoris,setfavoris] = useState([]);
    const [isload,setisload] = useState(false);

    useFocusEffect(
        useCallback(()=>{
        init();

    },[])


    );

    

    async function init(){
        const value = await getLocalStorage("favoris");
        if(value) {
            setfavoris(value)
            setisload(true);

        }else {
            setfavoris([]);
            setisload(true);

        }


    }

   

     


 console.log("less favoris enrgeistré",favoris);
 if(!isload) return <Loading/>
    return(
        <View style={{padding : 10}}>
               <FlatList
        data={favoris}
        keyExtractor={(item)=>item.id}
        renderItem={({item})=>{
            return <MyCardCrypto crypto={item}/>

        }}

    
        />

        </View>
     

    );


}