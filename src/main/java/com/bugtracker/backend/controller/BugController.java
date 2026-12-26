
package com.bugtracker.backend.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bugtracker.backend.model.Bug;
import com.bugtracker.backend.service.BugService;

@RestController
@RequestMapping("/api/bugs")
@CrossOrigin(origins = "http://localhost:3000")
public class BugController {

    private final BugService bugService;

    public BugController(BugService bugService) {
        this.bugService = bugService;
    }

    // Create a new bug
    @PostMapping
    public Bug createBug(@RequestBody Bug bug) {
        return bugService.createBug(bug);
    }

    // Get all bugs
    @GetMapping
    public List<Bug> getAllBugs() {
        return bugService.getAllBugs();
    }

    // Get bug by ID
    @GetMapping("/{id}")
    public ResponseEntity<Bug> getBugById(@PathVariable Long id) {
        return ResponseEntity.of(bugService.getBugById(id));
    }

    // Update bug by ID
    @PutMapping("/{id}")
    public ResponseEntity<Bug> updateBug(
            @PathVariable Long id,
            @RequestBody Bug bug) {

        return bugService.updateBug(id, bug)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete bug by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBug(@PathVariable Long id) {
        if (bugService.getBugById(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        bugService.deleteBug(id);
        return ResponseEntity.noContent().build();
    }
}
