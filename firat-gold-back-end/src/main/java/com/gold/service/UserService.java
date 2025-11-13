package com.gold.service;

import com.gold.domain.User;
import com.gold.domain.Role;
import java.util.List;
import java.util.Optional;

public interface UserService {

    User saveUser(User user);
    Role saveRole(Role role);

    User login(String email, String password);
    void addRoleToUser(String username,String roleName);
    User getUser(String username);
    List<User> getUsers();
}