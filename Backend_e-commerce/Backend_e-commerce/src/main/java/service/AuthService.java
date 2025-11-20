package service;

import entities.Role;
import entities.User;
import repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    public User register(User user) {

        if (user.getRole() == null) {
            user.setRole(Role.CUSTOMER);
        }
        return userRepository.save(user);
    }

    public User login(String username, String password) {
        return userRepository.findByUsername(username)
                .filter(u -> u.getPassword().equals(password))
                .filter(u -> !u.isBlocked())
                .orElse(null);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUser(long id) {
        return userRepository.findById(id).orElse(null);
    }

    public boolean deleteUser(long id) {
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public User blockUser(long id) {
        return userRepository.findById(id).map(user ->  {
            user.setBlocked(true);
            return userRepository.save(user);
        }).orElse(null);
    }

    public User unblockUser(long id) {
        return userRepository.findById(id).map(user ->   {
            user.setBlocked(false);
            return userRepository.save(user);
        }).orElse(null);
    }
}
