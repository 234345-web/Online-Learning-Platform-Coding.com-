package com.education.service;

import com.education.model.Course;
import com.education.model.UserCourse;
import com.education.repository.CourseRepository;
import com.education.repository.UserCourseRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class CourseService {

    private final CourseRepository courseRepo;
    private final UserCourseRepository userCourseRepo;

    public CourseService(CourseRepository courseRepo, UserCourseRepository userCourseRepo) {
        this.courseRepo = courseRepo;
        this.userCourseRepo = userCourseRepo;
    }

    public List<Course> getAllCourses() {
        return courseRepo.findAll();
    }

    // ✅ New method for course detail
    public Optional<Course> getCourseById(Long id) {
        return courseRepo.findById(id);
    }

    public Course addCourse(Course course) {
        if (course.getVideoUrl() != null && course.getVideoUrl().contains("watch?v=")) {
        String videoId = course.getVideoUrl().split("v=")[1];
        course.setVideoUrl("https://www.youtube.com/embed/" + videoId);
    }
        return courseRepo.save(course);
    }

    public void deleteCourse(Long id) {
        courseRepo.deleteById(id);
    }

    public List<Course> getCoursesForUser(String email) {
        List<UserCourse> enrollments = userCourseRepo.findByUserEmail(email);
        return enrollments.stream()
                .map(UserCourse::getCourse)
                .collect(Collectors.toList());
    }

    public void enrollUserInCourse(String email, Long courseId) {
        boolean alreadyEnrolled = userCourseRepo.existsByUserEmailAndCourse_Id(email, courseId);
        if (!alreadyEnrolled) {
            Course course = courseRepo.findById(courseId)
                    .orElseThrow(() -> new RuntimeException("Course not found"));

            UserCourse enrollment = new UserCourse();
            enrollment.setUserEmail(email);
            enrollment.setCourse(course);

            userCourseRepo.save(enrollment);
        }
    }
}
