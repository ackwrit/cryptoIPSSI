import { getLocalStorage } from "./stockagelocal";

export async function appartenanceFavoris(crypto){
    
     const favoris = await getLocalStorage("favoris");
     
                if(!favoris) return false;
                const isPresent = favoris.some((item)=>{
                    return item.id === crypto.id;
                });
                
                return isPresent;
                

}