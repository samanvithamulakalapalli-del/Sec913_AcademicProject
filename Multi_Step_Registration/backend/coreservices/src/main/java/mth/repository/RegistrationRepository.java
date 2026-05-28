package mth.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import mth.models.Registration;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {
}
