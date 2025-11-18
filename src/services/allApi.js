import axiosConfig from "./axiosConfig";
import { Baseurl } from "./baseURL";

 export const addResume=async(reqBody)=>{
   return await axiosConfig('post',`${Baseurl}/resumeData`,reqBody)
}

export const getResume=async () => {
  return await axiosConfig('get',Baseurl+'/resumeData',"")
}

export const deleteResume=async (id) => {
  return await axiosConfig('delete',`${Baseurl}/resumeData/${id}`,{})
}

export const editResume=async (id,reqBody) => {
  return await axiosConfig('put',`${Baseurl}/resumeData/${id}`,reqBody)
}