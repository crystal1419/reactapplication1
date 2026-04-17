import { useState } from "react"
import { bookinfo } from "../bookinfo";

function ProptDrillingDemo()
{
   var [books,setBooks]=useState(bookinfo);

   return (
    <>
    <List books={books}></List>
    </>
   )
}
export default ProptDrillingDemo;

const List=({books})=>{
    return(<div className="cardContainer">
        {books.map((book)=>{
            return (
                <SingleBook book={book}></SingleBook>
            ) 
            })}
    </div>)

}

const SingleBook=({book})=>{
    return(
        <div className="card">
            <h3>{book.id}</h3>
            <h3>{book.title}</h3>
            <img sr={book.imgpath} width="150px" alt="not found"></img>
            <h4>{book.author}</h4>
            <h5>{book.genore}</h5>
        </div>
    )
}