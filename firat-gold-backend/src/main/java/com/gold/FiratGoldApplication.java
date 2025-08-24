package com.gold;

import com.gold.entity.Role;
import com.gold.entity.User;
import com.gold.service.UserService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.Bean;

import java.util.ArrayList;

@SpringBootApplication
public class FiratGoldApplication {

    public static void main(String[] args) {
        SpringApplication.run(FiratGoldApplication.class, args);
    }

    @Bean
    CommandLineRunner run(UserService userService) {
        return args -> {
            userService.saveRole(new Role(null, "ROLE_USER"));
            userService.saveRole(new Role(null, "ROLE_MANAGER"));
            userService.saveRole(new Role(null, "ROLE_ADMIN"));
            userService.saveRole(new Role(null, "ROLE_SUPER_ADMIN"));

            userService.saveUser(new User(null, "furkan@gmail.com", "ffirat", "12345", true, new ArrayList<>()));
            userService.addRoleToUser("ffirat", "ROLE_ADMIN");
        };

    }
}
