import FontAwesome from "@react-native-vector-icons/fontawesome";
import { Text, TouchableOpacity, View } from "react-native";
import { styleApp } from "../styles/app.styles";

export function Navbar({state,navigation}){
    return (
        <View style={styleApp.navbarstyle}>
            {state.routes.map((route,index)=>{
                const isFocused = state.index === index;
                let iconName;
                if(route.name === "home") iconName ="home";
                if(route.name === "favoris") iconName ="star";
                if(route.name === "profil") iconName ="gear";
                 return (
                    <TouchableOpacity style={styleApp.navelement}
                    key={route.key}
                    onPress={()=> navigation.navigate(route.name)}>
                            <FontAwesome
                            name={iconName}
                            size={20}
                            color={(isFocused)?"blue":"black"}

                            
                            
                            />
                            <Text style={{color:(isFocused)?"blue":"black"}}> 
                                {route.name === "home"?"cryptos"
                                :route.name === "favoris"?"Mes Favoris"
                                :"Profil"}
                            </Text>

                    </TouchableOpacity>
                 )

            })
           
            
            }

        </View>

    );
}