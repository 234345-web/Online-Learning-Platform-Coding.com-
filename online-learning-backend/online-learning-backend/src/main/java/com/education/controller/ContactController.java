package com.education.controller;

import com.education.model.ContactMessage;
import com.education.repository.ContactMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;


@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:3000") // allow frontend access
public class ContactController {

    @Autowired
    private ContactMessageRepository contactRepo;

    @PostMapping
    public String sendMessage(@RequestBody ContactMessage message) {
        contactRepo.save(message);
        return "Message received!";
    }
    @GetMapping
public List<ContactMessage> getAllMessages() {
    return contactRepo.findAll();
}

}
