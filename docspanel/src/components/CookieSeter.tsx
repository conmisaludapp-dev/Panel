'use client'

import { useEffect } from "react";
import Cookies from 'universal-cookie';

type CookieSeterProps = {
    cookieName: string;
    cookieValue: string;

};

const CookieSeter: React.FC<CookieSeterProps> = ({cookieName, cookieValue}) => {

    useEffect(() => {    
        const cookies = new Cookies();
        cookies.set(cookieName, cookieValue, {path:'/'})           
    }, [cookieName,cookieValue])
     
    return (
    null
    )
}

export default CookieSeter