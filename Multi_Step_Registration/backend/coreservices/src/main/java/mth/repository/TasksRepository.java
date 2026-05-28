package mth.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import mth.models.Tasks;

public interface TasksRepository extends JpaRepository<Tasks, Long>{

}