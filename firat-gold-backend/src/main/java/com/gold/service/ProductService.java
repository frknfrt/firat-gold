package com.gold.service;

import com.gold.entity.Product;
import com.gold.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

//    private final ProductRepository productRepository;
//
//    public ProductService(ProductRepository productRepository) {
//        this.productRepository = productRepository;
//    }
//
//    public List<Product> getAllProducts() {
//        return productRepository.findAll();
//    }
//
//    public Product saveProduct(Product product) {
//        return productRepository.save(product);
//    }
//
//    public Product updateProduct(Long id, Product product) {
//        Product existingProduct = productRepository.findById(id)
//                .orElseThrow(() -> new IllegalArgumentException("Ürün bulunamadı: " + id));
//
//        existingProduct.setName(product.getName());
//        existingProduct.setPrice(product.getPrice());
//        existingProduct.setDescription(product.getDescription());
//        existingProduct.setImg(product.getImg());
//        existingProduct.setCategory(product.getCategory());
//
//        return productRepository.save(existingProduct);
//    }
//
//    public void deleteProduct(Long id) {
//        if (!productRepository.existsById(id)) {
//            throw new IllegalArgumentException("Silinecek ürün bulunamadı: " + id);
//        }
//        productRepository.deleteById(id);
//    }
}