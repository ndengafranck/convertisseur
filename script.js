// Les unite avec leurs differente conversion
const element = { 
        "longeur":["metre(m)","millimetre(mm)","centimetre(cm)"],
        "vitesse": ["metre par seconde (m/s)","centimetre par secconde (cm/s)","kilometre par heure (km/h)","noeud"],
        "pression": ["pascal (Pa)","bar (bar)","atmosphere (atm)","millimetre de mercure (mmHg)","metre de colonne d'eau (MCE)"],
        "densite": ["Kilogramme par metre cube (Kg/m^3)","gramme par litre (g/l)","livre par pied cube(lb/ft^3)"],
        "force": ["Newton(N)","Dyne(dyn)","Kilogramme force(Kg.f)","livre-force (lbf)"]
    }

document.getElementById("unite").addEventListener("change", () => {
    const unite = document.getElementById("unite").value; 

    // affiche le choix de l'ingenieur sur le h3
    document.getElementById("choix").textContent = `Votre choix est "${unite}"`;

    //obtenir les entree des options
    const convertir_de = document.getElementById("converti_de");
    const convertir_a = document.getElementById("converti_a");

    // suprimmer les autres option
    convertir_de.innerHTML = ``;
    convertir_a.innerHTML = ``;
    //cree des options dependent du choix de l'ingenieur
    element[unite].forEach((el)=>{
        convertir_a.innerHTML += `<option value="${el}">${el}</option>`;
        convertir_de.innerHTML += `<option value="${el}">${el}</option>`;
    });

    
    console.log(`L'unite est ${element[unite]}`)
    
});



//fonction de conersion
// 1. LONGUER
const conersion_longeur = (unite_de,valuer_de,unite_a) => {
    var reponse = 0;
    console.log(`${unite_de} a ${unite_a}`);
    switch(unite_de){
        case "metre(m)":
            switch(unite_a){
                case "metre(m)":
                    reponse = valuer_de;
                    break;
                case "millimetre(mm)":
                    reponse = valuer_de * 1000;
                    break;
                case "centimetre(cm)":
                    reponse = valuer_de * 100;
                    break;
                default:
                    break;
            }
            break;
        
        case "millimetre(mm)":
            switch(unite_a){
                case "metre(m)":
                    reponse = valuer_de / 1000;
                    break;
                case "millimetre(mm)":
                    reponse = valuer_de;
                    break;
                case "centimetre(cm)":
                    reponse = valuer_de / 10;
                    break;
                default:
                    break;
            }
            break;
        
        case "centimetre(cm)":
            switch(unite_a){
                case "metre(m)":
                    reponse = valuer_de / 100;
                    break;
                case "millimetre(mm)":
                    reponse = valuer_de * 10;
                    break;
                case "centimetre(cm)":
                    reponse = valuer_de;
                    break;
                default:
                    break;
            }
            break;
        
        default:
            break;
    }

    return reponse;
}

//2. VITESSE
const conersion_vitesse = (unite_de,valuer_de,unite_a)=>{
    var reponse = 0;
    console.log(`${unite_de} a ${unite_a}`);

    switch(unite_de){
        case "metre par seconde (m/s)":
            switch(unite_a){
                case "metre par seconde (m/s)":
                    reponse = valuer_de;
                     break;
                case "centimetre par secconde (cm/s)":
                    reponse = valuer_de * 100;
                    break;
                case "kilometre par heure (km/h)":
                    reponse = valuer_de * 3.6;
                    break;
                case "noeud":
                    reponse = valuer_de / 0.5144;
                    break;
                default:
                    break;
            }
            break;
        case "centimetre par secconde (cm/s)":
            switch(unite_a){
                case "metre par seconde (m/s)":
                    reponse = valuer_de / 100;
                     break;
                case "centimetre par secconde (cm/s)":
                    reponse = valuer_de;
                    break;
                case "kilometre par heure (km/h)":
                    reponse = (valuer_de / 100) * 3.6; 
                    break;
                case "noeud":
                    reponse = (valuer_de / 100) / 0.5144;
                    break;
                default:
                    break;
            }
            break;
        case "kilometre par heure (km/h)":
            switch(unite_a){
                case "metre par seconde (m/s)":
                    reponse = valuer_de / (3.6);
                     break;
                case "centimetre par secconde (cm/s)":
                    reponse = (valuer_de / (3.6)) * 100;
                    break;
                case "kilometre par heure (km/h)":
                    reponse = valuer_de;
                    break;
                case "noeud":
                    reponse = (valuer_de / (3.6)) / 0.5144;
                    break;
                default:
                    break;
            }
            break;
        case "noeud":
            switch(unite_a){
                case "metre par seconde (m/s)":
                    reponse = valuer_de * 0.5144;
                     break;
                case "centimetre par secconde (cm/s)":
                    reponse = valuer_de * 0.5144 * 100;
                    break;
                case "kilometre par heure (km/h)":
                    reponse = valuer_de * 0.5144 * 3.6;
                    break;
                case "noeud":
                    reponse = valuer_de;
                    break;
                default:
                    break;
            }
            break;
        default:
            break;
    }
    return reponse;
}

//3. PRESSION
const conersion_pression = (unite_de,valuer_de,unite_a)=>{
    var reponse = 0;
    console.log(`${unite_de} a ${unite_a}`);

    switch(unite_de){
        case "pascal (Pa)":
            switch(unite_a){
                case "pascal (Pa)":
                    reponse = valuer_de;
                    break;
                case "bar (bar)":
                    reponse = valuer_de * (1/100000);
                    break;
                case "atmosphere (atm)":
                    reponse = valuer_de / 101325;
                    break;
                case "millimetre de mercure (mmHg)":
                    reponse = (valuer_de / 101325) * 760;
                    break;
                case "metre de colonne d'eau (MCE)":
                    reponse = (valuer_de * (1/100000)) * 0.09807;
                    break;
                default:
                    break;
            }
            break;
        case "bar (bar)":
            switch(unite_a){
                case "pascal (Pa)":
                    reponse = valuer_de * 100000;
                    break;
                case "bar (bar)":
                    reponse = valuer_de;
                    break;
                case "atmosphere (atm)":
                    reponse = valuer_de / 1.01325;
                    break;
                case "millimetre de mercure (mmHg)":
                    reponse = (valuer_de / 1.01325) * 760;
                    break;
                case "metre de colonne d'eau (MCE)":
                    reponse = (valuer_de) * 0.09807;
                    break;
                default:
                    break;
            }
            break;
        case "atmosphere (atm)":
            switch(unite_a){
                case "pascal (Pa)":
                    reponse = valuer_de * 101325;
                    break;
                case "bar (bar)":
                    reponse = valuer_de * 1.01325;
                    break;
                case "atmosphere (atm)":
                    reponse = valuer_de;
                    break;
                case "millimetre de mercure (mmHg)":
                    reponse = (valuer_de) * 760;
                    break;
                case "metre de colonne d'eau (MCE)":
                    reponse = (valuer_de * 1.01325) * 0.09807;
                    break;
                default:
                    break;
            }
            break;
        case "millimetre de mercure (mmHg)":
            switch(unite_a){
                case "pascal (Pa)":
                    reponse = (valuer_de / 760) * 101325;
                    break;
                case "bar (bar)":
                    reponse = (valuer_de / 760) * 1.01325;
                    break;
                case "atmosphere (atm)":
                    reponse = valuer_de / 760;
                    break;
                case "millimetre de mercure (mmHg)":
                    reponse = valuer_de;
                    break;
                case "metre de colonne d'eau (MCE)":
                    reponse = ((valuer_de / 760) * 1.01325) * 0.09807;
                    break;
                default:
                    break;
            }
            break;
        case "metre de colonne d'eau (MCE)":
            switch(unite_a){
                case "pascal (Pa)":
                    reponse = (valuer_de * 100000) * 0.09807;
                    break;
                case "bar (bar)":
                    reponse = valuer_de * 0.09807;
                    break;
                case "atmosphere (atm)":
                    reponse = (valuer_de  * 0.09807) / 1.01325;
                    break;
                case "millimetre de mercure (mmHg)":
                    reponse = ((valuer_de  * 0.09807) / 1.01325) * 760
                    break;
                case "metre de colonne d'eau (MCE)":
                    reponse = valuer_de;
                    break;
                default:
                    break;
            }
            break;
        default:
            break;
    }
    return reponse;
}
 
//4. DENSITE
const conersion_densite = (unite_de,valuer_de,unite_a)=>{
    var reponse = 0;
    console.log(`${unite_de} a ${unite_a}`);

    switch(unite_de){
        case "Kilogramme par metre cube (Kg/m^3)":
            switch(unite_a){
                case "Kilogramme par metre cube (Kg/m^3)":
                    reponse = valuer_de;
                    break;
                case "gramme par litre (g/l)":
                    reponse = valuer_de;
                    break;
                case "livre par pied cube(lb/ft^3)":
                    reponse = valuer_de * 0.06243;
                    break;
                default:
                    break;
            }
            break;
        case "gramme par litre (g/l)":
            switch(unite_a){
                case "Kilogramme par metre cube (Kg/m^3)":
                    reponse = valuer_de;
                    break;
                case "gramme par litre (g/l)":
                    reponse = valuer_de;
                    break;
                case "livre par pied cube(lb/ft^3)":
                    reponse = valuer_de * 0.06243;
                    break;
                default:
                    break;
            }
            break;
        case "livre par pied cube(lb/ft^3)":
            switch(unite_a){
                case "Kilogramme par metre cube (Kg/m^3)":
                    reponse = valuer_de / 0.06243;  
                    break;
                case "gramme par litre (g/l)":
                    reponse = valuer_de / 0.06243;
                    break;
                case "livre par pied cube(lb/ft^3)":
                    reponse = valuer_de;
                    break;
                default:
                    break;
            }
            break;
        default:
            break;
    }

    return reponse;

}

//5. FORCE
const conersion_force = (unite_de,valuer_de,unite_a) =>{
    var reponse = 0;
    console.log(`${unite_de} a ${unite_a}`);

    switch(unite_de){

        case "Newton(N)":
            switch(unite_a){
                case "Newton(N)":
                    reponse = valuer_de;
                    break;
                case "Dyne(dyn)":
                    reponse = valuer_de * 100000;
                    break;
                case "Kilogramme force(Kg.f)":
                    reponse = valuer_de / 9.81;
                    break;
                case "livre-force (lbf)":
                    reponse = valuer_de / 4.45;
                    break;
                default:
                    break;
            }
            break;
        
        case "Dyne(dyn)":
            switch(unite_a){
                case "Newton(N)":
                    reponse = valuer_de / 100000;
                    break;
                case "Dyne(dyn)":
                    reponse = valuer_de;
                    break;
                case "Kilogramme force(Kg.f)":
                    reponse = (valuer_de / 100000) / 9.81;
                    break;
                case "livre-force (lbf)":
                    reponse = (valuer_de / 100000) / 4.45;
                    break;
                default:
                    break;
            }
            break;
        case "Kilogramme force(Kg.f)":
            switch(unite_a){
                case "Newton(N)":
                    reponse = valuer_de * 9.81;
                    break;
                case "Dyne(dyn)":
                    reponse = (valuer_de * 9.81) * 100000;
                    break;
                case "Kilogramme force(Kg.f)":
                    reponse = valuer_de;
                    break;
                case "livre-force (lbf)":
                    reponse = (valuer_de * 9.81) / 4.45;
                    break;
                default:
                    break;
            }
            break;
        case "livre-force (lbf)":
            switch(unite_a){
                case "Newton(N)":
                    reponse = valuer_de * 4.45;
                    break;
                case "Dyne(dyn)":
                    reponse = (valuer_de * 4.45) * 100000;
                    break;
                case "Kilogramme force(Kg.f)":
                    reponse = (valuer_de * 4.45) / 9.81;
                    break;
                case "livre-force (lbf)":
                    reponse = valuer_de;
                    break;
                default:
                    break;
            }
            break;
        default:
            break;
    }
    return reponse;
}

//obtenir les inputs
var valuer_a = document.getElementById("valuer_a");
var valuer_de = document.getElementById("valuer_de");


//Ajoute changement an temp reel de valuer

valuer_de.addEventListener("input", ()=>{
    //validee le nombre entree par l'ingenieur
    if(!Number(valuer_de.value)){
        document.getElementById("erreur").textContent = `Svp entree un nombre`;
        return;
    }else{
        //efacer le message d'erreur
        document.getElementById("erreur").textContent = ``;

        const choix = document.getElementById("unite").value;
        const convertir_de = document.getElementById("converti_de").value;
        const convertir_a = document.getElementById("converti_a").value;
    
        switch(choix){
            case "longeur":
                console.log(`valeur: ${conersion_longeur(convertir_de,Number(valuer_de.value),convertir_a)}`);
                valuer_a.value = conersion_longeur(convertir_de,Number(valuer_de.value),convertir_a);
                break;
            case "vitesse":
                valuer_a.value = conersion_vitesse(convertir_de,Number(valuer_de.value),convertir_a);
                break;
            case "pression":
                valuer_a.value = conersion_pression(convertir_de,Number(valuer_de.value),convertir_a);
                break;
            case "densite":
                valuer_a.value = conersion_densite(convertir_de,Number(valuer_de.value),convertir_a);
                break;
            case "force":
                valuer_a.value = conersion_force(convertir_de,Number(valuer_de.value),convertir_a);
                break;
            default:
                valuer_a.value = valuer_de.value;
                break;
        }
}

});

/*
valuer_de.addEventListener("input", ()=>{
    //validee le nombre entree par l'ingenieur
    if(!Number(valuer_de.value)){
        document.getElementById("erreur").textContent = `Svp entree un nombre`;
    }else{
        document.getElementById("erreur").textContent = ``;
    }

    valuer_a.value = valuer_de.value;
});
*/
