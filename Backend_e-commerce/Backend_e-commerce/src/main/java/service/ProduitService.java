package service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import entities.Produit;
import entities.Categorie;
import repository.ProduitRepository;
import repository.CategorieRepository;

@Service
public class ProduitService {

    @Autowired
    private ProduitRepository produitRepository;

    @Autowired
    private CategorieRepository categorieRepository;

    public List<Produit> getAllProduits() {
        return produitRepository.findAll();
    }

    public Optional<Produit> getProduitById(Long id) {
        return produitRepository.findById(id);
    }

    public Produit createProduit(Produit produit) {
        if (produit.getCategorie() != null && produit.getCategorie().getIdCat() != null) {
            Categorie cat = categorieRepository.findById(produit.getCategorie().getIdCat())
                    .orElseThrow(() -> new RuntimeException("Categorie not found"));
            produit.setCategorie(cat);
        }
        return produitRepository.save(produit);
    }

    public Produit updateProduit(Long id, Produit produitDetails) {
        Produit produit = produitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit not found"));

        produit.setDesignation(produitDetails.getDesignation());
        produit.setPrix(produitDetails.getPrix());
        produit.setQte(produitDetails.getQte());
        produit.setDateAchat(produitDetails.getDateAchat());

        if (produitDetails.getPhotoURL() != null &&  !produitDetails.getPhotoURL().isEmpty()) {
            produit.setPhotoURL(produitDetails.getPhotoURL());
        }

        if (produitDetails.getCategorie() != null && produitDetails.getCategorie().getIdCat() != null) {
            Categorie cat = categorieRepository.findById(produitDetails.getCategorie().getIdCat())
                    .orElseThrow(() -> new RuntimeException("Categorie not found"));
            produit.setCategorie(cat);
        }

        return produitRepository.save(produit);
    }

    public void deleteProduit(Long id) {
        Produit produit = produitRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produit not found"));


        if (produit.getPhotoURL() != null && !produit.getPhotoURL().isEmpty()) {
            Path file = Paths.get("uploads").resolve(produit.getPhotoURL());
            try {
                Files.deleteIfExists(file);
            } catch (IOException e) {
                e.printStackTrace();
            }
        }

        produitRepository.deleteProduitFromCommandes(id);
        produitRepository.forceDelete(id);

    }
}
