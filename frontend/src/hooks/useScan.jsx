import { useState } from "react";
import { runScan } from "../api/scan";

export function useScan(){
    const [loading,setLoading]=useState(false);
    const [error,setError]=useState(null);
    const [data,setData]=useState(null);

    async function startScan(payload){
        setLoading(true);
        setError(null);
        setData(null);

        try{
            const result=await runScan(payload);
            setData(result);
        }catch(err){
            setError(err.message || "Scan failed");
        }finally{
            setLoading(false);
        }

    }

    return {
        loading,
        error,
        data,
        startScan
    };
}