package entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "products")
public class Produit {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idProd;

    private String designation;

    private LocalDate dateAchat;

    private double prix;

    private int qte;

    private String photoURL;

    // Many products belong to one category
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "idCat")
    @JsonIgnoreProperties("produits")
    private Categorie categorie;

    public Produit() {}

    public Produit(String designation, LocalDate dateAchat, double prix, int qte, String photoURL, Categorie categorie) {
        this.designation = designation;
        this.dateAchat = dateAchat;
        this.prix = prix;
        this.qte = qte;
        this.photoURL = photoURL;
        this.categorie = categorie;
    }

    public Long getIdProd() {
        return idProd;
    }

    public void setIdProd(Long idProd) {
        this.idProd = idProd;
    }

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public LocalDate getDateAchat() {
        return dateAchat;
    }

    public void setDateAchat(LocalDate dateAchat) {
        this.dateAchat = dateAchat;
    }

    public double getPrix() {
        return prix;
    }

    public void setPrix(double prix) {
        this.prix = prix;
    }

    public int getQte() {
        return qte;
    }

    public void setQte(int qte) {
        this.qte = qte;
    }

    public String getPhotoURL() {
        return photoURL;
    }

    public void setPhotoURL(String photoURL) {
        this.photoURL = photoURL;
    }

    public Categorie getCategorie() {
        return categorie;
    }

    public void setCategorie(Categorie categorie) {
        this.categorie = categorie;
    }
}
