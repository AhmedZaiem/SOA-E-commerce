package service;

import entities.Commande;
import entities.Produit;
import entities.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import repository.CommandeRepository;
import repository.ProduitRepository;
import repository.UserRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CommandeService {

    @Autowired
    private CommandeRepository commandeRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProduitRepository produitRepository;

    public Commande save(Commande commande) {

        Long userId = commande.getUser().getId();
        User fullUser = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));
        commande.setUser(fullUser);

        List<Produit> fullProducts = commande.getProduits().stream()
                .map(p -> produitRepository.findById(p.getIdProd())
                        .orElseThrow(() -> new RuntimeException("Produit not found with id: " + p.getIdProd())))
                .collect(Collectors.toList());
        commande.setProduits(fullProducts);

        long total = (long) fullProducts.stream()
                .mapToDouble(p -> p.getPrix() * p.getQte())
                .sum();
        commande.setTotal(total);

        commande.setDate(LocalDate.now());

        return commandeRepository.save(commande);
    }

    public List<Commande> getAll() {
        return commandeRepository.findAll();
    }

    public Commande getById(Long id) {
        return commandeRepository.findById(id).orElse(null);
    }
}
