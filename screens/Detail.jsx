import { Image, ImageBackground, Text,View } from "react-native";
import back from '../assets/background.jpg'
import { styleApp } from "../styles/app.styles";
import { MyComeBack } from "../components/MyComeBack";
import FontAwesome from "@react-native-vector-icons/fontawesome";

export function Details({route}){
    const crypto = route.params.cryptoInfo;
    const isPositif = crypto.percent >=0;
    const formatlisible = (crypto.price ?? 0).toLocaleString("fr-FR",{
        minimumFractionDigits : 0,
        maximumFractionDigits : 2
    });
     const formatpercent = (crypto.percent ?? 0).toLocaleString("fr-FR",{
        minimumFractionDigits : 0,
        maximumFractionDigits : 2
    });
    return (
        <ImageBackground source={back} style={styleApp.image} imageStyle={{opacity:0.4}}>
            <MyComeBack titre="Details"/>
            <View style={{alignItems:"center"}}>
                    <Text style={{fontSize :40,fontWeight:"bold",margin : 10}}>{crypto.name}</Text>
            <Image source={{uri:crypto.logo}} height={80} width={80} style={{margin:10}}/>

            
            
              <Text style={{fontSize:30}}>{formatlisible} €</Text>
               <Text style={{fontSize:20 ,color:(isPositif)?"green":"red"}}>{formatpercent} %</Text>

            </View>
          

        

        </ImageBackground>
        

    );
}