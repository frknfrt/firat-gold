package com.gold.service;

import com.gold.entity.Role;
import com.gold.entity.User;
import com.gold.repository.RoleRepository;
import com.gold.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
@Service @RequiredArgsConstructor @Transactional @Slf4j
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    public UserServiceImpl(RoleRepository roleRepository,UserRepository userRepository) {
        this.roleRepository = roleRepository;
        this.userRepository=userRepository;
    }
    @Override
    public User saveUser(User user) {
        return userRepository.save(user);

    }

    @Override
    public Role saveRole(Role role) {
        return roleRepository.save(role);
    }

    @Override
    public void addRoleToUser(String userName, String roleName) {
        User user=userRepository.findByUsername(userName);
        Role role=roleRepository.findByName(roleName);
        user.getRoles().add(role);


    }

    @Override
    public User getUser(String userName) {
        return userRepository.findByUsername(userName);
    }

    @Override
    public List<User> getUsers() {
        return userRepository.findAll();
    }
}
