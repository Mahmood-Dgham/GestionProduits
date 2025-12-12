package com.example.projectgestionproduitsbackend.Repository;

import com.example.projectgestionproduitsbackend.Entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IProductRepository extends JpaRepository<Product, Long> {
}
