import { ActivityIndicator, ImageBackground, Text,View } from "react-native";
import background from "../assets/background.jpg"
import { styleApp } from "../styles/app.styles";

export function Loading(){
    return (
        <ImageBackground source={background} style={[styleApp.image,{justifyContent:"center",alignItems:"center"}]} imageStyle={{opacity:0.4}}>
        
                <ActivityIndicator size="large" color="black"/>
                <Text style={{fontSize : 20}}>En chargement ...</Text>

            

        </ImageBackground>

    );
}
