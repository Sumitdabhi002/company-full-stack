import axios from 'axios';

// export const getIdFromUrl = (url) => {
//   const parts = url.split("/").filter(Boolean); // remove empty strings
//   return parts[parts.length - 1]; // last part is ID
// };


const all_api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/v1/",
    headers:{
        "Content-Type": "application/json",
    }
})

export default all_api;