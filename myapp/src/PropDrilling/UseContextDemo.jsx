import { createContext,useContext } from "react";
import { useState } from "react";
import { bookinfo } from "../bookinfo";

var BookContainer=createContext();
function UseContextDemo()
{
 var [books,setBooks]=useState(bookinfo);
 const removeBook= (id)=>{
    var balancebook=books.filter((  ))
 }




}
 