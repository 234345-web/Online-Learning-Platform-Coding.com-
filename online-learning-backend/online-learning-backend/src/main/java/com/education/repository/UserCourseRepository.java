package com.education.repository;

import com.education.model.UserCourse;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface UserCourseRepository extends JpaRepository<UserCourse, Long> {
    List<UserCourse> findByUserEmail(String email);
    boolean existsByUserEmailAndCourse_Id(String email, Long courseId);
}
