package service

import "plant-server/internal/repository"

type SponsorService interface {
	List() (interface{}, error)
}

type sponsorService struct {
	repo repository.SponsorRepository
}

func (s *sponsorService) List() (interface{}, error) {
	return s.repo.ListAll()
}

