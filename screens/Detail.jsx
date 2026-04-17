import { Image, ImageBackground, Text,View } from "react-native";
import back from '../assets/background.jpg'
import { styleApp } from "../styles/app.styles";
import { MyComeBack } from "../components/MyComeBack";
import FontAwesome from "@react-native-vector-icons/fontawesome";
import { LineChart } from "react-native-gifted-charts";
import { useCallback, useEffect, useState } from "react";
import { gethistoric } from "../services/apicrypto";
import { Loading } from "./loading";
import { MyButtonFavoris } from "../components/MyButtonfavoris";
import { useFocusEffect } from "@react-navigation/native";
import { appartenanceFavoris } from "../services/function";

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
    const [data,setdata] = useState([]);
    const [isexisted,setexisted] = useState(false);
    const formatYLabel = (value)=>{
        if(value <= 1000) return value; 
        return `${value/1000} k`};


        
            useEffect(()=>{
                const run = async ()=>{
                init();
                const value = await isReactContain();
                
                setexisted(value);
                
                };
                run();

            },[])
    

   
  

   
   

    async function init(){
        const value = await gethistoric(crypto.id);
       
        const resultat = value.market_caps.map((p)=>{
            const price = Number(p[1]);
            
            
            const jour = new Date(p[0]);
            const label = jour.toLocaleDateString("fr-FR",{
                day :"2-digit",
                month :"2-digit",
                hour :"2-digit",
                minute :"2-digit"
                
            })
            return {label : label, value :price}
        })
      
        setdata(resultat);
         
            





    }
  


    async function isReactContain(){
        
        const resultat = await appartenanceFavoris(crypto)
        console.log("valeur de resultat is eExisted",resultat)
        
        
        return resultat;

    }
    if(!data) return <Loading/>

    return (
        <ImageBackground source={back} style={styleApp.image} imageStyle={{opacity:0.4}}>
            <View style={{flexDirection:"row", justifyContent:"space-between",alignItems:"center",paddingHorizontal:10}}>
                <MyComeBack titre="Details"/>
                <MyButtonFavoris crypto={crypto} isValue = {isexisted}/>

            </View>
            

            <View style={{alignItems:"center"}}>
                    <Text style={{fontSize :40,fontWeight:"bold",margin : 10}}>{crypto.name}</Text>
            <Image source={{uri:crypto.logo}} height={80} width={80} style={{margin:10}}/>

            
            
              <Text style={{fontSize:30}}>{formatlisible} €</Text>
               <Text style={{fontSize:20 ,color:(isPositif)?"green":"red"}}>{formatpercent} %</Text>

            </View>
            <LineChart
            key={data.length}
            yAxisLabelSuffix=" €"
            
            yAxisLabelTexts={{
                  fontSize : 10,
                
                marginLeft : 5

            }}
            yAxisLabelWidth={60}
            initialSpacing={10}
           
            width={500}
            height={400}
            animationDuration={10000}
            data={data}
            hideDataPoints={true}
            isAnimated ={true}
            rotateLabel ={true}
            
            color1="purple"
            formatYLabel={formatYLabel}
            xAxisLabelTextStyle ={{
                fontSize : 10,
                width : 60,
                marginLeft : 5
            }}
            
            
            curved ={true}
            
            
            />


            
            
          

        

        </ImageBackground>
        

    );
}