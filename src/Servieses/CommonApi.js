import axios from "axios";

const CommonApi=async(reqMothod,reqUrl,reqdata)=>{
   const config={
         method:reqMothod,
         url:reqUrl,
         data:reqdata
    }
 return await  axios(config).then((res)=>{
        return res
    }).catch((err)=>{
        return err
    })
}

export default CommonApi