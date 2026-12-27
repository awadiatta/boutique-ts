
import type { Produit, LignePanier } from "./types.ts";

export let panier: LignePanier[] = [];

export function ajouterAuPanier(produit: Produit): void {
    const ligneExistante = panier.find(
        ligne => ligne.produit.id === produit.id
    );

    if (ligneExistante) {
        if (ligneExistante.quantite < produit.stock) {
            ligneExistante.quantite++;
        }
    } else {
        if (produit.stock > 0) {
            panier.push({
                produit: produit,
                quantite: 1
            });
        }
    }
}

export function supprimerDuPanier(id: number): void {
    panier = panier.filter(
        ligne => ligne.produit.id !== id
    );
}

export function calculerTotal(): number {
    return panier.reduce(
        (total, ligne) =>
            total + ligne.produit.prix * ligne.quantite,
        0
    );
}

export function calculerNombreArticles(): number {
    return panier.reduce(
        (total, ligne) => total + ligne.quantite,
        0
    );
}
