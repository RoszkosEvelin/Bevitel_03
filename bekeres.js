function kuldes(){
    let nev=document.getElementById('nev').value
    let iszam=document.getElementById('iranyitoszam').value
    let varos=document.getElementById('varos').value
    let kozterulet=document.getElementById('kozterulet').value
    let hazszam=document.getElementById('hazszam').value

    localStorage.setItem("név",nev);
    localStorage.setItem("irányítószám",iszam);
    localStorage.setItem("város",varos);
    localStorage.setItem("közterület",kozterulet);
    localStorage.setItem("házszám",hazszam);

    let ujnev="Nincs adat"
    let ujiszam="Nincs adat"
    let ujvaros="Nincs adat"
    let ujkozterulet="Nincs adat"
    let ujhazszam="Nincs adat"
    if (nev==""){
        localStorage.setItem("név",ujnev)
    }
    else{
        localStorage.setItem("név",nev)
    }

    if (iszam==""){
        localStorage.setItem("irányítószám",ujiszam)
    }
    else{
        localStorage.setItem("irányítószám",iszam)
    }

    if (varos==""){
        localStorage.setItem("város",ujvaros)
    }
    else{
        localStorage.setItem("város",varos)
    }

    if (kozterulet==""){
        localStorage.setItem("közterület",ujkozterulet)
    }
    else{
        localStorage.setItem("közterület",kozterulet)
    }

    if (hazszam==""){
        localStorage.setItem("házszám",ujhazszam)
    }
    else{
        localStorage.setItem("házszám",hazszam)
    }



    document.getElementById("adatok").style.visibility=`visible`
    document.getElementById("nev-space").innerHTML=localStorage.getItem("név")
    document.getElementById("iszam-space").innerHTML=localStorage.getItem("irányítószám")
    document.getElementById("varos-space").innerHTML=localStorage.getItem("város")
    document.getElementById("kozterulet-space").innerHTML=localStorage.getItem("közterület")
    document.getElementById("hazszam-space").innerHTML=localStorage.getItem("házszám")

    console.log(ujnev);


}

function torles(){
    localStorage.clear();
}
