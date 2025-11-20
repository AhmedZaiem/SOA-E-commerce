package entities;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name="commandes")
public class Commande {

    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    private Long idCommand;

    private Long total;

    @ManyToOne
    @JoinColumn(name = "user_id")
    @JsonIgnoreProperties("commandes")
    private User user;

    private String userName;

    @ManyToMany
    @JoinTable(
            name="commande_produits",
            joinColumns = @JoinColumn(name = "commande_id"),
            inverseJoinColumns = @JoinColumn(name="produit_id")

    )
    private List<Produit> produits;

    private LocalDate date;

    public Commande() {}

    public void setIdCommand(Long id) {
        this.idCommand = id;
    }

    public Long getIdCommand() {
        return idCommand;
    }

    public void setTotal(Long total) {
        this.total = total;
    }

    public Long getTotal() {
        return total;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public User getUser() {
        return user;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getUserName() {
        return userName;
    }

    public void setProduits(List<Produit> produits) {
        this.produits = produits;
    }

    public List<Produit> getProduits() {
        return produits;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public LocalDate getDate() {
        return date;
    }

}
