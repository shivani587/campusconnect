
package com.campusconnect.student_service;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = {
    "http://localhost:5173",
    "http://localhost:5174"
})
public class StudentController {

    @GetMapping("/api/students")
    public List<Map<String, Object>> getStudents() {
        return List.of(
            Map.of(
                "id", 1,
                "name", "Ananya Rao",
                "department", "Computer Science",
                "year", "3rd Year",
                "interests", "Web Development",
                "initials", "AR"
            ),
            Map.of(
                "id", 2,
                "name", "Rahul Kumar",
                "department", "Electronics",
                "year", "2nd Year",
                "interests", "Robotics",
                "initials", "RK"
            ),
            Map.of(
                "id", 3,
                "name", "Priya Sharma",
                "department", "Computer Science",
                "year", "3rd Year",
                "interests", "AI & ML",
                "initials", "PS"
            )
        );
    }
}
