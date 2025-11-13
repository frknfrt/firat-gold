package com.gold;

import com.gold.service.UserService;
import com.gold.domain.Role;
import com.gold.domain.User;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.ArrayList;

@SpringBootApplication(scanBasePackages = "com.gold")
public class FiratGoldApplication {

    public static void main(String[] args) {
        SpringApplication.run(FiratGoldApplication.class, args);
    }



}
