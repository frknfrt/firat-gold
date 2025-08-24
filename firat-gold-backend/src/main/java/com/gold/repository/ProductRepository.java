package com.gold.repository;

import com.gold.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    // CRUD (Create, Read, Update, Delete) operasyonları JpaRepository tarafından otomatik olarak sağlanır.
}