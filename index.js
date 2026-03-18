import { HÍRESSAKKOZÓK } from "./adatok.js";
import { ppozicio,utesEllenorzes } from "./fug.js";

function megjelenitese( HÍRESSAKKOZÓK) {
    const tableELEM=document.querySelector("article")
    tableELEM.innerHTML=""
    HÍRESSAKKOZÓK.forEach(function(sakk,i){
        tableELEM.innerHTML(sakk)
    })
}