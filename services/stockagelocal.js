import AsyncStorage from "@react-native-async-storage/async-storage";

export async function setLocalStorage(key,value){
    await AsyncStorage.setItem(key,JSON.stringify(value))
    

}

export async function getLocalStorage(key){
    const value = await AsyncStorage.getItem(key);
    if(!value) return;
    const parsed = JSON.parse(value);
    return parsed;
}