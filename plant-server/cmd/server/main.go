package main

import (
	"log"

	"plant-server/internal/config"
	"plant-server/internal/handler"
	"plant-server/internal/repository"
	"plant-server/internal/seed"
	"plant-server/internal/service"
	"plant-server/pkg/database"
)

// Bootstrap the HTTP server.
func main() {
	cfg, err := config.Load()
	if err != nil {
		log.Fatalf("load config: %v", err)
	}

	db, err := database.ConnectMySQL(cfg.MySQL.DSN)
	if err != nil {
		log.Fatalf("connect db: %v", err)
	}

	if err := database.AutoMigrate(db); err != nil {
		log.Fatalf("auto migrate: %v", err)
	}
	if cfg.Data.AutoSeed {
		if err := seed.New(db, cfg.Data.Dir).Run(); err != nil {
			log.Fatalf("seed data: %v", err)
		}
	}

	// Init repositories and services
	repos := repository.NewRepositories(db)
	svcs := service.NewServices(repos)

	// Router / handlers
	r := handler.NewRouter(cfg, svcs)

	log.Printf("listening on %s", cfg.HTTP.Addr)
	if err := r.Run(cfg.HTTP.Addr); err != nil {
		log.Fatalf("server exit: %v", err)
	}
}
