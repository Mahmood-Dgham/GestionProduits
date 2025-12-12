package com.example.projectgestionproduitsbackend.Controller;

import com.example.projectgestionproduitsbackend.Entity.Product;
import com.example.projectgestionproduitsbackend.Repository.IProductRepository;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@CrossOrigin("*")
@RequestMapping("/product")
public class ProductController {
    private final IProductRepository ipr;

    @GetMapping("/all")
    public List<Product> findAll() {
        return ipr.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> findById(@PathVariable Long id) {
        return ipr.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Product> create(@RequestBody Product product) {
        Product saved = ipr.save(product);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Product> update(@PathVariable Long id, @RequestBody Product product) {
        return ipr.findById(id)
                .map(existing -> {
                    product.setId(existing.getId());
                    Product updated = ipr.save(product);
                    return ResponseEntity.ok(updated);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteById(@PathVariable Long id) {
        if (!ipr.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        ipr.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}


