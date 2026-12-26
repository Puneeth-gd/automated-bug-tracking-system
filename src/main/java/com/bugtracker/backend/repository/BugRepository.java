package com.bugtracker.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.bugtracker.backend.model.Bug;

@Repository
public interface BugRepository
        extends JpaRepository<Bug, Long> {
}