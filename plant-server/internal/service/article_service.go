package service

import (
	"plant-server/internal/model"
	"plant-server/internal/repository"
)

type ArticleService interface {
	List(filter repository.ArticleFilter) ([]model.Article, error)
	Get(id string) (*model.Article, error)
}

type articleService struct {
	repo repository.ArticleRepository
}

func (s *articleService) List(filter repository.ArticleFilter) ([]model.Article, error) {
	return s.repo.List(filter)
}

func (s *articleService) Get(id string) (*model.Article, error) {
	return s.repo.FindByID(id)
}

