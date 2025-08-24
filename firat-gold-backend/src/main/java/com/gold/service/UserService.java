package com.gold.service;

import com.gold.entity.Role;
import com.gold.entity.User;
import com.gold.repository.UserRepository;

import java.util.ArrayList;
import java.util.List;


public interface UserService {

    User saveUser(User user);
    Role saveRole(Role role);
    void addRoleToUser(String userName,String roleName);
    User getUser(String userName);
    List<User> getUsers();
}