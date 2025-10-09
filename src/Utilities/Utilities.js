import { toast } from "react-toastify";

export const getStoredApps = () => {

    const storedAppStr = localStorage.getItem('AppId');

    if(storedAppStr){
        const storedApp = JSON.parse(storedAppStr);
        return storedApp;
    }
    else{
        return []
    }
}

export const addToStore = (id) => {

    const storedAppData = getStoredApps();

    if(storedAppData.includes(id)){
        toast('Cannot Add');
    }
    else{
        storedAppData.push(id);
        const data = JSON.stringify(storedAppData);
        localStorage.setItem('AppId' , data)
        toast('Installed')
    }
}

export const removeFromStore = (id) => {
    const storedAppData = getStoredApps(); // get current stored IDs

    console.log(storedAppData)
    const updatedData = storedAppData.filter(appId => parseInt(appId) !== (id)); // remove the matching id

    console.log(updatedData);
    localStorage.setItem('AppId', JSON.stringify(updatedData)); // save the new list
};
