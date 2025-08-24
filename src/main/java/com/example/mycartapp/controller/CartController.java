package com.example.mycartapp.controller;

import com.example.mycartapp.entity.CartItem;
import com.example.mycartapp.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartRepository cartRepository;

    @GetMapping
    public List<CartItem> getAllItems() {
        return cartRepository.findAll();
    }

    @PostMapping
    public CartItem addItem(@RequestBody CartItem item) {
        return cartRepository.save(item);
    }

    @DeleteMapping("/{id}")
    public void deleteItem(@PathVariable Long id) {
        cartRepository.deleteById(id);
    }
}
