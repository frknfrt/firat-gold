package com.gold.domain;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@Table(name = "roles")
@NoArgsConstructor
public class Role {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NonNull
    private String name;

    // sadece roleName alan constructor
    public Role(String roleName) {
        this.name = roleName;
    }

    // tüm alanları alan constructor
    public Role(Long id, String roleName) {
        this.id = id;
        this.name = roleName;
    }

}
