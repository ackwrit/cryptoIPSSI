import { View,Text, TextInput } from "react-native";
import FontAwesome from "@react-native-vector-icons/fontawesome";
import { styleApp } from "../styles/app.styles";

export function Search({placeholder,iconeName ,onchange ,value}){
    return (
        <>
            <FontAwesome name={iconeName} size={15} color={"grey"}/>
            <TextInput style={{marginLeft : 10 ,width : "100%"}} placeholder={placeholder} onChangeText={onchange} value={value}/>
        </>

    );
}