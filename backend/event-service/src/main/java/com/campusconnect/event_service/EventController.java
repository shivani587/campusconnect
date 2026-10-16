
package com.campusconnect.event_service;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
public class EventController {

    @GetMapping("/api/events")
    public List<Map<String, Object>> getEvents() {
        return List.of(
            Map.of(
                "id", 1,
                "title", "Hackathon 2026",
                "category", "Technology",
                "date", "24 OCT",
                "time", "9:00 AM",
                "place", "Innovation Hub",
                "icon", "💻",
                "color", "lavender",
                "seats", 45
            ),
            Map.of(
                "id", 2,
                "title", "Design Workshop",
                "category", "Workshop",
                "date", "27 OCT",
                "time", "2:00 PM",
                "place", "Creative Studio",
                "icon", "🎨",
                "color", "peach",
                "seats", 20
            ),
            Map.of(
                "id", 3,
                "title", "Campus Music Night",
                "category", "Culture",
                "date", "30 OCT",
                "time", "6:00 PM",
                "place", "Open Auditorium",
                "icon", "🎸",
                "color", "mint",
                "seats", 80
            )
        );
    }
}
