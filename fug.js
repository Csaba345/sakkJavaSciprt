export function ppozicio(lep1,lep2){
    const lep1Elem = document.getElementById("pozicio1")
    const lep2Elem = document.getElementById("pozicio2")
    
    let gombElem = document.getElementById("gomb")
    gombElem.addEventListener("click",function(){
        let lep1 = lep1Elem.value;
        let lep2 = lep2Elem.value;
        console.log(lep1, lep2);
        utesEllenorzes(lep1, lep2);
        if (lep1.length < 2 || lep2.length < 2) return; 
        const eredmeny = utesEllenorzes(lep1, lep2);
        console.log("Ütésben van:", eredmeny);
    
    })
    
    
}

export function utesEllenorzes(lep1,lep2){
    let o1 = lep1[0];
    let s1 = lep1[1];
    let o2 = lep2[0];
    let s2 = lep2[1]

    switch (o1) {
        case a:
            o1=1
            break;
        case b:
            o1=2
            break;
        case c:
            o1=3
            break;
        case d:
            o1=4
            break;
        case e:
            o1=5
            break;
        case f:
            o1=6
            break;
        case g:
            o1=7
            break;
        case h:
            o1=9
            break;
        default:
            break;
    }
    switch (o2) {
        case a:
            o2=1
            break;
        case b:
            o2=2
            break;
        case c:
            o2=3
            break;
        case d:
            o2=4
            break;
        case e:
            o2=5
            break;
        case f:
            o2=6
            break;
        case g:
            o2=7
            break;
        case h:
            o2=9
            break;
        default:
            break;
    }

    if (o1 === o2) {
        return true
    }else if (s1 === s2) {
        return true
    }else if (Math.abs(o1 - o2) === Math.abs(s1 - s2)) {
        return true
    }else{
        return false
    }
}