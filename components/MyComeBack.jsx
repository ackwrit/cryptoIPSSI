import { Text, TouchableOpacity, View } from "react-native";
import FontAwesome from "@react-native-vector-icons/fontawesome";
import { useNavigation } from "@react-navigation/native";

export function MyComeBack({titre}){
    const nav = useNavigation();

    return (
        <TouchableOpacity onPress={()=>{
            nav.goBack();

        }}>
             <View style={{flexDirection:"row",alignItems:"center"}}>
        <FontAwesome name="angle-left" size={30} style={{marginLeft : 5}}/>
      <Text style={{fontSize:20,marginLeft:5}}>{titre}</Text>
       </View>

        </TouchableOpacity>
   
    );

}