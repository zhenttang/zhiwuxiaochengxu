package service

import (
	"plant-server/internal/model"
	"plant-server/internal/repository"
)

type CategoryService interface {
	List() ([]model.Category, error)
}

type categoryService struct {
	repo repository.CategoryRepository
}

func (s *categoryService) List() ([]model.Category, error) {
	return s.repo.ListAll()
}
