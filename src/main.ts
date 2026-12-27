
import "./style.css";

import { catalogue } from "./catalogue.ts";
import { formatPrix } from "./outils.ts";
console.log(formatPrix(62000));
import {
    panier,
    ajouterAuPanier,
    supprimerDuPanier,
    calculerTotal,
    calculerNombreArticles
} from "./panier.ts";



const zoneCatalogue = document.querySelector<HTMLDivElement>("#catalogue");
const lignesPanier = document.querySelector<HTMLUListElement>("#lignes-panier");
const compteur = document.querySelector<HTMLSpanElement>("#compteur");
const total = document.querySelector<HTMLElement>("#total");


function afficherCatalogue(): void {
    if (!zoneCatalogue) return;

    zoneCatalogue.innerHTML = "";

    catalogue.forEach((produit) => {
        const carte = document.createElement("div");

        carte.className = "carte-produit";

        carte.innerHTML = `
            <h3>${produit.nom}</h3>
            <p>Prix : ${produit.prix.toLocaleString("fr-FR")} F CFA</p>
            <p>Catégorie : ${produit.categorie}</p>
            <p>Stock : ${produit.stock}</p>
            <button class="btn-ajouter">Ajouter au panier</button>
        `;

        const bouton = carte.querySelector<HTMLButtonElement>(".btn-ajouter");

        bouton?.addEventListener("click", () => {
            ajouterAuPanier(produit);
            afficherPanier();
        });

        zoneCatalogue.appendChild(carte);
    });
}


function afficherPanier(): void {
    if (!lignesPanier || !compteur || !total) return;

    lignesPanier.innerHTML = "";

    panier.forEach((ligne) => {
        const element = document.createElement("li");

        element.innerHTML = `
            ${ligne.produit.nom}
            x ${ligne.quantite}
            - ${(ligne.produit.prix * ligne.quantite).toLocaleString("fr-FR")} F CFA
            <button class="btn-supprimer">Supprimer</button>
        `;

        const bouton = element.querySelector<HTMLButtonElement>(".btn-supprimer");

        bouton?.addEventListener("click", () => {
            supprimerDuPanier(ligne.produit.id);
            afficherPanier();
        });

        lignesPanier.appendChild(element);
    });

    compteur.textContent = String(calculerNombreArticles());

    total.textContent = calculerTotal().toLocaleString("fr-FR") + " F CFA";
}


afficherCatalogue();
afficherPanier();
