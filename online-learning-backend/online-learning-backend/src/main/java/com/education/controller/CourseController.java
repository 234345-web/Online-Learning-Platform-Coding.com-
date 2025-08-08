package com.education.controller;

import com.education.model.Course;
import com.education.model.UserCourse;
import com.education.security.JwtUtil;
import com.education.service.CourseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseService courseService;

    @Autowired
    private JwtUtil jwtUtil;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    // 🔹 Get all courses
    @GetMapping
    public List<Course> getAllCourses() {
        return courseService.getAllCourses();
    }

    // 🔹 Get course by ID (for detail page)
    @GetMapping("/{id}")
    public Course getCourseById(@PathVariable Long id) {
        return courseService.getCourseById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));
    }

    // 🔹 Add a new course (admin usage)
    @PostMapping
    public Course addCourse(@RequestBody Course course) {
        return courseService.addCourse(course);
    }

    // 🔹 Delete a course (admin usage)
    @DeleteMapping("/{id}")
    public void deleteCourse(@PathVariable Long id) {
        courseService.deleteCourse(id);
    }

    // 🔹 Enroll user in a course
    @PostMapping("/enroll")
    public void enrollInCourse(@RequestBody EnrollRequest request, @RequestHeader("Authorization") String tokenHeader) {
        String token = tokenHeader.replace("Bearer ", "");
        String email = jwtUtil.extractUsername(token);
        courseService.enrollUserInCourse(email, request.getCourseId());
    }

    // 🔹 Get courses for logged-in user
    @GetMapping("/my")
    public List<Course> getMyCourses(@RequestHeader("Authorization") String tokenHeader) {
        String token = tokenHeader.replace("Bearer ", "");
        String email = jwtUtil.extractUsername(token);
        return courseService.getCoursesForUser(email);
    }

    // 🔹 DTO for enrollment
    public static class EnrollRequest {
        private Long courseId;

        public Long getCourseId() {
            return courseId;
        }

        public void setCourseId(Long courseId) {
            this.courseId = courseId;
        }
    }
}
