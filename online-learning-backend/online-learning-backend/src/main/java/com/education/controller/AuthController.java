// package com.education.controller;

// import com.education.model.User;
// import com.education.security.JwtUtil;
// import com.education.service.AdminDetailsService;
// import com.education.service.UserService;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.authentication.AuthenticationManager;
// import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
// import org.springframework.security.core.userdetails.UserDetails;
// import org.springframework.web.bind.annotation.*;

// @RestController
// @RequestMapping("/api/auth")
// public class AuthController {

//     @Autowired
//     private AuthenticationManager authenticationManager;

//     @Autowired
//     private AdminDetailsService userDetailsService;

//     @Autowired
//     private JwtUtil jwtUtil;

//     @Autowired
//     private UserService userService;

//     @PostMapping("/register")
//     public ResponseEntity<?> register(@RequestBody User user) {
//         if (userService.findByEmail(user.getEmail()).isPresent()) {
//             return ResponseEntity.badRequest().body("User already exists");
//         }

//         User savedUser = userService.register(user);
//         return ResponseEntity.ok("User registered successfully");
//     }

//     @PostMapping("/login")
//     public ResponseEntity<?> login(@RequestBody User user) {
//         authenticationManager.authenticate(
//                 new UsernamePasswordAuthenticationToken(user.getEmail(), user.getPassword())
//         );

//         UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
//         String token = jwtUtil.generateToken(userDetails.getUsername());

//         return ResponseEntity.ok(token);
//     }
// }








package com.education.controller;

import com.education.model.User;
import com.education.security.JwtUtil;
import com.education.service.AdminDetailsService;
import com.education.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000") // ✅ Allow React frontend
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private AdminDetailsService userDetailsService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if (userService.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("User already exists");
        }

        User savedUser = userService.register(user);
        return ResponseEntity.ok("User registered successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        try {
            authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(user.getEmail(), user.getPassword())
            );
        } catch (BadCredentialsException ex) {
            return ResponseEntity.status(403).body("Invalid credentials");
        }

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        String token = jwtUtil.generateToken(userDetails.getUsername());

        return ResponseEntity.ok(token);
    }
}
