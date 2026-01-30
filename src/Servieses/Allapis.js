import baseUrl from "./BaseUrl";
import CommonApi from "./CommonApi";


// add resume

export const addResumeApi=async(data)=>{
    return await CommonApi("POST",`${baseUrl}/resume`,data)
}

// edit resume
export const fetchResumeid=async(id)=>{
   return await CommonApi("GET",`${baseUrl}/resume/${id}`,{})
}

// add history
 export const addDownloadHistApi=async(data)=>{
         return await CommonApi("POST",`${baseUrl}/history`,data)
  }


// get history
export const getAllHistApi=async()=>{
     return await CommonApi("GET",`${baseUrl}/history`,{})
}
// delete history
export const deletehist=async(id)=>{
    return await CommonApi("DELETE",`${baseUrl}/history/${id}`,{})
}

// edit update
export const editresume=async(id,data)=>{
    return await CommonApi("GET",`${baseUrl}/resume/${id}`,data)
}