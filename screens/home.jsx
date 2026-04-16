import { View,Text, ImageBackground, FlatList } from "react-native";
import backgroundImage from "../assets/background.jpg";
import { styleApp } from "../styles/app.styles";
import { Search } from "../components/search";
import { Mybutton } from "../components/Mybutton";
import { MyCardCrypto } from "../components/MyCardCrypto";
import { useEffect, useState } from "react";
import { getInfos } from "../services/apicrypto";
import { Loading } from "./loading";
import { useNavigation } from "@react-navigation/native";

export function Home(){
    
    const [data,setdata] = useState([]);
    const [isloading,setisloading] = useState(false);
    const [textTapped,settextTapped] = useState();
    const [allcryptos,setallcryptos] = useState([]);
    const nav = useNavigation();
    useEffect(()=>{
        init();
    },[])


    async function init(){
        const value = await getInfos();
        setisloading(true);
        setdata(value);
        setallcryptos(value);
    }


    function navigationDetail(){
        nav.navigate("detail")
    }

    
    function filtrage(text){
        settextTapped(text);
        const filtercryptos = allcryptos;
        const resultat = filtercryptos.filter((item)=>{
            return item.name.toLowerCase().includes(text.toLowerCase())
        });
        setdata(resultat);

    }
    if(!isloading)
    {
        return <Loading/>
    } else {
    return (
        
        <>
              <View style={styleApp.headline}>
                <Text style={styleApp.title}>Cryptos Tracker</Text>

            </View>
            <View style={styleApp.containerInput}>
                <Search placeholder="Entrer votre crypto" iconeName="search" onchange={filtrage} value={textTapped}/>

            </View>
           

              <View style={styleApp.listecoin}>
                <FlatList
                 data={data}
                 keyExtractor={item => item.id}
                 renderItem={({item})=>{
                    return <MyCardCrypto crypto= {item} onPress={navigationDetail}/>
                 }}
                />

                
                

            </View>

           
                <Mybutton title="Mes Favoris" />

            

            
         

            

            
            
        </>

    );
    }
}