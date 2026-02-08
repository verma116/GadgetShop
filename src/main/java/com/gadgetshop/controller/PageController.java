package com.gadgetshop.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PageController {

    @GetMapping("/index")
    public String homePage() {
        return "index";  // Loads src/main/resources/templates/index.html
    }
    
    @GetMapping("/products")
    public String productsPage() {
        return "products";  // Loads src/main/resources/templates/products.html
    }
    
    @GetMapping("/cart")
    public String cartPage() {
        return "cart";  // Loads src/main/resources/templates/cart.html
    }
    
    @GetMapping("/login")
    public String loginPage() {
        return "login";  // Loads src/main/resources/templates/cart.html
    }
    
    @GetMapping("/register")
    public String registerpage() {
    	return "register";
    }
    
    @GetMapping("/smartphones")
    public String smartphonePage() {
    	return "smartphones";
    }
    
    @GetMapping("/laptop")
    public String laptopPage() {
    	return "laptop";
    }
    
    @GetMapping("/Access")
    public String Accesspage() {
    	return "Access";
    }
    
    @GetMapping("/models")
    public String modelpage() {
    	return "models";
    }
    
    @GetMapping("/laptopmodel")
    public String laptopmodelpage() {
    	return "laptopmodel";
    }
    
    @GetMapping("/payment")
    public String paymentpage() {
    	return "payment";
    }
    
    @GetMapping("/paymentsuccess")
    public String paymentsuccesspage() {
    	return "paymentsuccess";
    }
    
    @GetMapping("/Accessmodel")
    public String Accessmodelpage() {
    	return "Accessmodel";
    }
    
}

