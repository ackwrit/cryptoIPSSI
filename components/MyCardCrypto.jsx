import { Text,View ,Image, TouchableOpacity} from "react-native";
import { styleApp } from "../styles/app.styles";
import { useNavigation } from "@react-navigation/native";

export function MyCardCrypto({crypto}){
    const isPositif = crypto.percent >=0;
    const nav = useNavigation();
    const lisibleNombre =(crypto.volume ?? 0).toLocaleString("fr-FR",{
        minimumFractionDigits : 0,
        maximumFractionDigits : 0
    });


     const formatPercent =(crypto.percent ?? 0).toLocaleString("fr-FR",{
        minimumFractionDigits : 0,
        maximumFractionDigits : 2
    });

    function navigationDetail(){
        nav.navigate("detail",{cryptoInfo:crypto})
    }
    return (
        <TouchableOpacity onPress={navigationDetail}>
              <View style={styleApp.containerCard}>
            <View style={styleApp.leadingCard}>
                <Image source={{uri:crypto.logo}} height={50} width={50}/>
            
               
            
             <View>
                <Text>{crypto.name} ({crypto.symbol.toUpperCase()})</Text>
                <Text>{lisibleNombre} €</Text>
            </View>
            </View>
            <View>
                <Text style={{color:(isPositif)?"green":"red"}}>{formatPercent} %</Text>
            </View>
        </View>

        </TouchableOpacity>
      

    );

}