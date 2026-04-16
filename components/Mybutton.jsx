import { View,Text, TouchableOpacity } from "react-native";
import { styleApp } from "../styles/app.styles";

export function Mybutton({title,iconName,onPress}){
    return (
        <>
         <TouchableOpacity onPress={onPress}>
            <View style={styleApp.containerButton}>
            <Text>{title}</Text>
            </View>
         </TouchableOpacity>
        </>

    );
}