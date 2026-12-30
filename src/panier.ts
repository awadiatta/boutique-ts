
import type { Produit, LignePanier } from "./types.ts";

// Ajouter un produit au panier
export function ajouterAuPanier(
    panier: LignePanier[],
    produit: Produit
): LignePanier[] {

    const existe = panier.some(
        ligne => ligne.produit.id === produit.id
    );

    if (existe) {
        return panier.map(ligne =>
            ligne.produit.id === produit.id
                ? { ...ligne, quantite: ligne.quantite + 1 }
                : ligne
        );
    }

    return [
        ...panier,
        {
            produit,
            quantite: 1
        }
    ];
}

// Retirer un produit du panier
export function retirerDuPanier(
    panier: LignePanier[],
    id: number
): LignePanier[] {

    return panier.filter(
        ligne => ligne.produit.id !== id
    );
}

// Calculer le nombre d'articles
export function nombreArticles(
    panier: LignePanier[]
): number {

    return panier.reduce(
        (total, ligne) => total + ligne.quantite,
        0
    );
}

// Calculer le total du panier
export function totalPanier(
    panier: LignePanier[]
): number {

    return panier.reduce(
        (total, ligne) =>
            total + ligne.produit.prix * ligne.quantite,
        0
    );
}
