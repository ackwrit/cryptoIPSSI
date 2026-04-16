import { StyleSheet } from "react-native";

export const styleApp = StyleSheet.create({
    image : {
        flex : 1,
        paddingVertical : 70
        
    },
    headline : {
        
        alignItems :"center",
        marginBottom : 15
    },
    title : {
        fontSize : 30,
        fontWeight :"bold"
    },
    containerInput : {
        backgroundColor :"white",
        borderRadius : 15,
        height : 40,
        padding : 10,
        marginHorizontal : 10,
        alignItems :"center",
        borderColor :"black",
        borderWidth : 1,
        flexDirection :"row",
        


    },
    
    listecoin : {
        flex : 1,
       
        marginTop : 10,
        padding : 10,
        borderRadius : 15,
        borderColor :"black",
        borderWidth : 1,
        marginHorizontal : 10
    },
    containerButton : {
        alignItems :"center",
        backgroundColor :"orange",
        paddingHorizontal : 10,
        marginHorizontal : 20,
        marginTop : 20,
        height : 40,
          borderRadius : 15,
        borderColor :"black",
        borderWidth : 1,
        justifyContent :"center",
        alignItems :"center"
    },


    containerCard : {
        backgroundColor :"white",
        flexDirection :"row",
        justifyContent :"space-between",
        alignItems :"center",
        padding : 10,
        borderRadius : 15,
        borderColor :"black",
        borderWidth : 1,
        marginVertical : 10

    },
    leadingCard : {
        flexDirection :"row",
        justifyContent :"space-evenly",
        width : "50%",
        alignItems :"center"
    },
    
    navbarstyle : {
        flexDirection :"row",
        marginHorizontal : 20,
        
        justifyContent :"space-evenly",
        alignItems :"center",
        
        backgroundColor :"white",
        height : 50,
        borderRadius : 15,
        marginVertical : 10



    },
    navelement:{
        justifyContent :"center",
        alignItems :"center"
    }

    

});