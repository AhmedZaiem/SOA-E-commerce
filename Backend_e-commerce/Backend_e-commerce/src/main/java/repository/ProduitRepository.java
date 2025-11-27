package repository;


import entities.Produit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

public interface ProduitRepository extends JpaRepository<Produit, Long> {

    @Modifying
    @Transactional
    @Query(value = "DELETE FROM products WHERE id_prod = :id", nativeQuery = true)
    void forceDelete(@Param("id") Long id);

    @Modifying
    @Transactional
    @Query(value = "DELETE FROM commande_produits WHERE produit_id = :id", nativeQuery = true)
    void deleteProduitFromCommandes(@Param("id") Long id);

}
