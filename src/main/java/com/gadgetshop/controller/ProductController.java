package com.gadgetshop.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ProductController {

    @GetMapping("/product")
    public String showProductPage() {
        return "products"; // Maps to product.html in templates
    }
}
